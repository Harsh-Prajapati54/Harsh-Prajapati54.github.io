import { ExternalLink } from "@/components/links";
import { LogoMark } from "@/components/logo-mark";
import { portfolio } from "@/data/portfolio";

const headerButton =
  "inline-flex min-h-10 items-center rounded-control border px-3 text-[14px] md:px-4 md:text-[15px] font-medium transition-hover";

export function SiteHeader() {
  return (
    <header className="container-page flex flex-wrap items-center gap-x-3 pt-4 md:flex-nowrap md:gap-x-6 md:py-4 lg:gap-x-8">
      <a
        href="#top"
        className="mr-auto inline-flex whitespace-nowrap min-h-10 items-center gap-2.5 text-[16px] font-semibold md:gap-3 md:text-[17px] md:[font-stretch:112%]"
      >
        <LogoMark />
        <span className="max-[22rem]:sr-only">{portfolio.name}</span>
      </a>

      <nav
        aria-label="Main"
        className="order-last w-full border-b border-line pt-2 md:order-none md:w-auto md:border-0 md:pt-0"
      >
        <ul className="flex justify-between whitespace-nowrap md:gap-5 lg:gap-7">
          {portfolio.nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center text-[16px] transition-hover hover:text-orange"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex gap-2">
        <ExternalLink
          href={portfolio.links.github}
          className={`${headerButton} border-line hover:border-graphite`}
        >
          GitHub
        </ExternalLink>
        <ExternalLink
          href={portfolio.links.resume}
          className={`${headerButton} border-graphite bg-graphite text-concrete hover:border-muted hover:bg-muted`}
        >
          Resume
        </ExternalLink>
      </div>
    </header>
  );
}
