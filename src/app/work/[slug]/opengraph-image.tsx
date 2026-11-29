import { galleryProjects, getProject } from "@/data/portfolio";
import { renderSocialCardImage, SOCIAL_CARD_SIZE } from "@/lib/social-card";

export const alt = "Project case study";
export const size = SOCIAL_CARD_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return galleryProjects.map((project) => ({ slug: project.id }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return renderSocialCardImage({
    title: project?.title,
    subtitle: project?.summary,
    kicker: project?.category,
  });
}
