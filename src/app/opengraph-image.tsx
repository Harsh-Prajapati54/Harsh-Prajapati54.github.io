import { renderSocialCardImage } from "@/lib/social-card";

export const alt =
  "Harsh Prajapati — AI/ML Engineer & Deep Learning Researcher";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return renderSocialCardImage();
}
