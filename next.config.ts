import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes a self-contained site to `out/`,
 * which can be hosted on Vercel, Netlify, GitHub Pages, S3 or any static host.
 *
 * Set NEXT_PUBLIC_BASE_PATH when the site lives under a sub-path
 * (for example "/portfolio" on GitHub Pages).
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // "." makes every _next asset relative, for hosts that serve the export from an unknown path.
  assetPrefix: process.env.NEXT_ASSET_PREFIX || undefined,
  images: { unoptimized: true },
  // Canonical URL for SEO: an explicit value wins, then Netlify's own site address (URL), else localhost.
  env: { NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "" },
  reactStrictMode: true,
};

export default nextConfig;
