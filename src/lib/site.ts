/** Canonical site origin (set NEXT_PUBLIC_SITE_URL to override). */
const origin =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://harsh-prajapati54.vercel.app");

export const siteUrl = origin.replace(/\/$/, "");
