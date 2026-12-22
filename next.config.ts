import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Runs Tailwind. Without this the site has no styling.
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  experimental: { inlineCss: true, serverActions: { bodySizeLimit: "4mb" } },
  async redirects() {
    return [
      { source: "/aims", destination: "/products", permanent: false },
      { source: "/cons-tech", destination: "/products", permanent: false },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/:slug.php", destination: "/:slug", permanent: true },
      { source: "/aims/index.html", destination: "/sites/aims/index.html", permanent: true },
      { source: "/cons-tech/index.htm", destination: "/sites/cons-tech/index.htm", permanent: true },
    ];
  },
};
export default nextConfig;
