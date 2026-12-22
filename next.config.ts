import type { NextConfig } from "next";

// Las fotos se guardan en el panel
const panelUrl = process.env.PANEL_URL;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: panelUrl ? [new URL("/storage/**", panelUrl)] : [],
    // Cada foto nueva tiene un nombre distinto: se puede guardar por un mes, aunque el panel se caiga
    minimumCacheTTL: 2_678_400,
    // El panel local está en localhost; en producción se mantiene bloqueado
    dangerouslyAllowLocalIP: panelUrl?.startsWith("http://localhost:") ?? false,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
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
