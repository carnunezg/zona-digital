import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // 404 propio, necesario porque el layout raíz vive en app/[lang]
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Español en "/" (idioma principal para SEO local) e inglés en "/en".
  async redirects() {
    return [{ source: "/es", destination: "/", permanent: true }];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/es" },
      // Sin esto, "/algo" calza con /[lang] y muestra el 404 genérico de Next en vez del nuestro.
      { source: "/:slug((?!es$|en$)[^/.]+)", destination: "/no-encontrada/:slug" },
    ];
  },
};

export default nextConfig;
