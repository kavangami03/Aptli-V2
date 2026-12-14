import type { NextConfig } from "next";

/** Safe defaults for a marketing site. Add a Content-Security-Policy once third-party scripts are known. */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  // URL rule: lowercase, hyphenated, trailing slash.
  trailingSlash: true,
  reactCompiler: true,
  reactStrictMode: true,
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // AVIF first, WebP fallback. Photo quality 75–85 (kavan-performance budget).
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    deviceSizes: [320, 375, 390, 480, 576, 768, 992, 1024, 1280, 1440, 1536, 1680, 1920, 2560],
    imageSizes: [32, 64, 96, 128, 160, 256, 384],
  },
  experimental: {
    // Tree-shake barrel imports so only the animation exports you use ship.
    optimizePackageImports: ["motion", "gsap"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
