import { ExternalLink } from "@/components/links";
import { portfolio } from "@/data/portfolio";

export function MoreProjects() {
  return (
    <section className="container-page pt-24 md:pt-36">
      <h2 className="text-[24px] leading-tight md:text-[32px]">More projects</h2>
      <ul className="mt-8 border-t border-line">
        {portfolio.moreProjects.map((project) => (
          <li
            key={project.href}
            className="group relative grid grid-cols-[14px_1fr] gap-x-4 gap-y-1 border-b border-line py-5 md:grid-cols-[14px_16rem_1fr] lg:grid-cols-[14px_1fr_33rem]"
          >
            <span
              aria-hidden="true"
              className="mt-[7px] size-3.5 border border-muted transition-hover group-focus-within:border-orange group-focus-within:bg-orange group-hover:border-orange group-hover:bg-orange"
            />
            {/* The link covers the row, so the whole row can be clicked. */}
            <ExternalLink
              href={project.href}
              className="link justify-self-start after:absolute after:inset-0"
            >
              {project.name}
            </ExternalLink>
            <p className="measure col-start-2 md:col-start-3">{project.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
