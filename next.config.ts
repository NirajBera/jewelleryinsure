import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML/CSS/JS site to /out,
// which can be uploaded to any host (cPanel, Hostinger, Netlify, Vercel...).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // English (/) and Hindi (/hi/) are separate root layouts, so the 404 page brings its own document:
  // app/global-not-found.tsx.
  experimental: { globalNotFound: true },
};

export default nextConfig;
