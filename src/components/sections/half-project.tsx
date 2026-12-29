import { LinkRow } from "@/components/links";
import type { Project } from "@/data/portfolio";

interface HalfProjectProps {
  project: Project;
  caption: string;
  className: string;
  /** The drawing. */
  children: React.ReactNode;
}

export function HalfProject({
  project,
  caption,
  className,
  children,
}: HalfProjectProps) {
  return (
    <article className={`flex flex-col ${className}`}>
      <h3 className="text-[22px] md:text-[24px] leading-tight">{project.title}</h3>
      <p className="mt-4 measure">{project.description}</p>
      <figure className="mt-8 md:mt-auto md:pt-8">
        <div className="flex h-24 items-end">{children}</div>
        <figcaption className="mt-4 text-[15px]">{caption}</figcaption>
      </figure>
      <p className="mt-6 text-[16px] text-muted">
        Built with {project.builtWith}
      </p>
      <div className="mt-4">
        <LinkRow links={project.links} />
      </div>
    </article>
  );
}
