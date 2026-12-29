import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The case study pages are gone; keep their old links working.
  redirects() {
    return [{ source: "/work/:path*", destination: "/#work", permanent: true }];
  },
};

export default nextConfig;
