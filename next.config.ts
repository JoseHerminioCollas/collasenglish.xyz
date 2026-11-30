import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Production build exports the static site to docs/ (served by GitHub Pages).
  // The dev server uses .next/ so its cache never lands in docs/.
  distDir: process.env.NODE_ENV === "development" ? ".next" : "docs",
  output: "export",
  images: { unoptimized: true }, // disables server image optimization
  trailingSlash: true,
  // Two root layouts (app/(es), app/(en)) need a global 404: app/global-not-found.tsx
  experimental: { globalNotFound: true },
};

export default nextConfig;
