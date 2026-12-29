import type { Link } from "@/data/portfolio";

const buttonBase =
  "inline-flex min-h-11 items-center justify-center rounded-control border px-5 text-[16px] font-medium transition-hover";

export const buttonStyles = {
  primary: `${buttonBase} border-graphite bg-graphite text-concrete hover:border-muted hover:bg-muted`,
  secondary: `${buttonBase} border-line hover:border-graphite`,
  bandPrimary: `${buttonBase} border-concrete bg-concrete text-graphite hover:border-surface hover:bg-surface focus-concrete`,
  bandSecondary: `${buttonBase} border-concrete text-concrete hover:bg-concrete hover:text-graphite focus-concrete`,
};

interface ExternalLinkProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export function ExternalLink({
  href,
  className = "link",
  children,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

export function LinkRow({ links }: { links: Link[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((link) => (
        <li key={link.href}>
          <ExternalLink href={link.href}>{link.label}</ExternalLink>
        </li>
      ))}
    </ul>
  );
}
