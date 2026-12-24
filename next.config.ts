import type { NextConfig } from "next";

const pages = ["academics", "achievements", "campus-life", "contact", "scholarship"];

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  // Keep links to the previous HTML version of the site working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      ...pages.map((p) => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true })),
    ];
  },
};

export default nextConfig;
