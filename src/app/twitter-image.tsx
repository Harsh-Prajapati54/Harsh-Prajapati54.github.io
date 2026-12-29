import { portfolio } from "@/data/portfolio";
import { renderSocialCard, socialCardSize } from "@/lib/social-card";

export const alt = portfolio.title;
export const size = socialCardSize;
export const contentType = "image/png";

export default function Image() {
  return renderSocialCard();
}
