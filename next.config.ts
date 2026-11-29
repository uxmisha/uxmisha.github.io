import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages only serves static files: `npm run build` writes the site to `out/`.
  output: "export",
  // There is no image optimization server there, so images are served as they are.
  images: { unoptimized: true },
};

export default nextConfig;
