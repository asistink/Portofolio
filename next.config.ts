import type { NextConfig } from "next";

// On Vercel (VERCEL=1), use the native Next.js 16 deployment pipeline so all
// statically prerendered (Static/SSG) routes are served directly from Vercel's
// Edge CDN without `output: "export"` adapter or Output Directory conflicts.
// Locally (and when STATIC_EXPORT=true), emit `out/` for static hosting and
// Playwright E2E (`src/lib/serve-out.mjs`).
const isStaticExport =
  process.env.STATIC_EXPORT === "true" || process.env.VERCEL !== "1";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" } : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
