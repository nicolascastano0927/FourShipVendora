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
  // La página principal ("/") y "/app" son la app de Vendora configurable (public/vendora.html).
  // La landing de Next.js sigue en src/app/page.tsx y se ve en /landing.
  // Nadie entra directo al archivo: todos pasan por "/" (donde está el portero de WorkOS).
  async redirects() {
    return [{ source: "/vendora.html", destination: "/", permanent: false }];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/vendora.html" },
        { source: "/app", destination: "/vendora.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
