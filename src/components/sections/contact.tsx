import { CopyEmailButton } from "@/components/copy-email-button";
import { ExternalLink, buttonStyles } from "@/components/links";
import { portfolio } from "@/data/portfolio";

export function Contact() {
  const { email, linkedin, github, resume } = portfolio.links;
  const links = [
    { label: "LinkedIn", href: linkedin },
    { label: "GitHub", href: github },
    { label: "Resume", href: resume },
  ];

  return (
    <footer id="contact" className="bg-orange text-concrete">
      <div className="container-page py-20 md:py-28">
        <h2 className="text-[30px] leading-[1.15] md:text-[48px]">
          {portfolio.contact.heading}
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${email}`} className={buttonStyles.bandPrimary}>
            {email}
          </a>
          <CopyEmailButton
            email={email}
            className={`${buttonStyles.bandSecondary} min-w-36 cursor-pointer`}
          />
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-4">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.label}>
                <ExternalLink
                  href={link.href}
                  className="focus-concrete underline decoration-1 underline-offset-4 transition-hover hover:text-surface"
                >
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
          <p>{portfolio.contact.location}</p>
        </div>
      </div>
    </footer>
  );
}
