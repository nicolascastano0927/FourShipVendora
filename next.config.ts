import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // La página principal es la app de Vendora (public/vendora.html), igual al artifact.
  // La landing de Next.js sigue en src/app/page.tsx y se ve en /landing.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/vendora.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
