import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ── Image optimization ───────────────────────────
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 2592000, // 30 days
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },


  // ── Performance ──────────────────────────────────
  compress: true,
  poweredByHeader: false,

  // ── Security & caching headers ───────────────────
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      // Aggressive caching for static product images
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },

  // ── SEO redirects ────────────────────────────────
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/shop", destination: "/products", permanent: true },
      { source: "/product/:slug", destination: "/products/:slug", permanent: true },
      { source: "/category/:slug", destination: "/categories/:slug", permanent: true },
      // retired RO line; links to these were shared on WhatsApp
      { source: "/products/bharatvolt-aquaneer", destination: "/ro", permanent: true },
      { source: "/products/bharatvolt-aquaneer-pro", destination: "/ro", permanent: true },
      { source: "/products/bharatvolt-aquaneer-copper", destination: "/ro", permanent: true },
      { source: "/products/aqua-royal-blue-ro-cabinet", destination: "/ro", permanent: true },
    ];
  },
};

export default nextConfig;
