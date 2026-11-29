import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { isConfiguredValue, portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { SmartLink } from "@/components/ui/smart-link";
import { CopyEmailButton } from "@/components/sections/copy-email-button";
import { RevealHeading } from "@/components/motion/reveal-heading";

/**
 * Editorial closing CTA, one-click clipboard email copy, and minimal footer.
 */
export function ContactFooter() {
  const email = portfolioData.links.email;
  const emailConfigured = isConfiguredValue(email);

  return (
    <footer
      id="contact"
      className="border-t border-border bg-card/50 pb-10 pt-16 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-background p-7 sm:p-10 lg:p-12">
          <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="inline-flex items-center rounded-md border border-border bg-card px-2 py-0.5 font-semibold text-foreground/85">
              08
            </span>
            <span className="text-muted-foreground">/ Contact</span>
          </div>

          <RevealHeading className="max-w-3xl font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            {portfolioData.contact.heading}
          </RevealHeading>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {portfolioData.contact.statement}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {emailConfigured ? (
              <a
                href={`mailto:${email}`}
                className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-semibold text-background hover:bg-accent focus-visible:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="size-4" />
                <span>{email}</span>
              </a>
            ) : (
              <SmartLink
                href={email}
                className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-semibold text-background hover:bg-accent focus-visible:bg-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="size-4" />
                <span>Email</span>
              </SmartLink>
            )}

            {emailConfigured ? <CopyEmailButton email={email} /> : null}

            <a
              href={portfolioData.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 font-mono text-xs font-medium text-foreground hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <GitHubIcon className="size-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="size-3.5" />
            </a>

            <SmartLink
              href={portfolioData.links.linkedin}
              className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 font-mono text-xs font-medium text-foreground hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <LinkedInIcon className="size-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="size-3.5" />
            </SmartLink>

            <SmartLink
              href={portfolioData.links.hashnode}
              className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 font-mono text-xs font-medium text-foreground hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>Hashnode</span>
              <ArrowUpRight className="size-3.5" />
            </SmartLink>

            <SmartLink
              href={portfolioData.links.resumePdf}
              className="interactive-quiet inline-flex h-11 items-center gap-2 rounded-lg border border-border-strong bg-card px-4 font-mono text-xs font-medium text-foreground hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
        </div>
      </div>
    </footer>
  );
}
