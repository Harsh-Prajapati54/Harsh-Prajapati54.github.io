"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
} from "lucide-react";
import { isConfiguredValue, portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { SmartLink } from "@/components/ui/smart-link";
import { useToast } from "@/components/ui/toast-provider";

/**
 * Editorial closing CTA, one-click clipboard email copy with toast
 * confirmation, and minimal portfolio footer.
 */
export function ContactFooter() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const email = portfolioData.links.email;
  const emailConfigured = isConfiguredValue(email);

  const handleCopyEmail = async () => {
    if (!emailConfigured) {
      showToast("Set [INSERT_EMAIL] in src/data/portfolio.ts", "info");
      return;
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      setCopied(true);
      showToast(`Copied ${email} to clipboard`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(`Email: ${email}`, "info");
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-border bg-card/50 pb-10 pt-16 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-background p-7 sm:p-10 lg:p-12">
          <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="inline-flex items-center rounded-md border border-border bg-card px-2 py-0.5 font-semibold text-foreground/85">
              07
            </span>
            <span className="text-muted-foreground">/ Contact</span>
          </div>

          <h2 className="max-w-3xl font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            {portfolioData.contact.heading}
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {portfolioData.contact.statement}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {emailConfigured ? (
              <a
                href={`mailto:${email}`}
                className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-accent-foreground hover:opacity-90 focus-visible:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="size-4" />
                <span>{email}</span>
              </a>
            ) : (
              <SmartLink
                href={email}
                placeholderNote="Set [INSERT_EMAIL] in src/data/portfolio.ts"
                className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-accent-foreground hover:opacity-90 focus-visible:opacity-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="size-4" />
                <span>Email</span>
              </SmartLink>
            )}

            <button
              type="button"
              onClick={handleCopyEmail}
              className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 font-mono text-xs font-medium text-foreground hover:border-border-strong hover:bg-card-elevated focus-visible:border-border-strong focus-visible:bg-card-elevated cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-accent" />
                  <span className="text-accent">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5 text-muted-foreground" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <a
              href={portfolioData.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 font-mono text-xs font-medium text-accent hover:border-accent/60 hover:bg-accent-tint focus-visible:border-accent/60 focus-visible:bg-accent-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <GitHubIcon className="size-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="size-3.5" />
            </a>

            <SmartLink
              href={portfolioData.links.linkedin}
              placeholderNote="Set [INSERT_LINKEDIN_URL] in src/data/portfolio.ts"
              className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 font-mono text-xs font-medium text-accent hover:border-accent/60 hover:bg-accent-tint focus-visible:border-accent/60 focus-visible:bg-accent-tint cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <LinkedInIcon className="size-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="size-3.5" />
            </SmartLink>

            <SmartLink
              href={portfolioData.links.hashnode}
              placeholderNote="Set [INSERT_HASHNODE_URL] in src/data/portfolio.ts"
              className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 font-mono text-xs font-medium text-accent hover:border-accent/60 hover:bg-accent-tint focus-visible:border-accent/60 focus-visible:bg-accent-tint cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>Hashnode</span>
              <ArrowUpRight className="size-3.5" />
            </SmartLink>

            <SmartLink
              href={portfolioData.links.resumePdf}
              placeholderNote="Set [INSERT_RESUME_PDF_URL] in src/data/portfolio.ts"
              className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg border border-accent/45 bg-accent-tint px-4 font-mono text-xs font-medium text-accent hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <FileText className="size-3.5" />
              <span>Resume PDF</span>
              <ArrowUpRight className="size-3.5" />
            </SmartLink>
          </div>

          <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {portfolioData.contact.responseNote}
          </p>
        </div>

        {/* Bottom Legal / Attribution Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {portfolioData.profile.name} ·{" "}
            {portfolioData.profile.institution}
          </div>
          <div>PyTorch First-Principles · Dark &amp; Light Editorial Bento</div>
        </div>
      </div>
    </footer>
  );
}
