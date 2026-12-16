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
  // "/" es la página de bienvenida pública (public/inicio.html): lo primero que ve el cliente.
  // "/app" es la app de Vendora (public/vendora.html). La landing de Next.js sigue en /landing.
  // Nadie entra directo a los archivos: todos pasan por "/" o "/app".
  async redirects() {
    return [
      { source: "/vendora.html", destination: "/app", permanent: false },
      { source: "/inicio.html", destination: "/", permanent: false },
      { source: "/entrar.html", destination: "/entrar", permanent: false },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/inicio.html" },
        { source: "/app", destination: "/vendora.html" },
        { source: "/entrar", destination: "/entrar.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
