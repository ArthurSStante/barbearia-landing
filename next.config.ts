import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // As fotos em public/images têm 1600px de largura; não adianta o Next gerar versões maiores.
    deviceSizes: [640, 750, 828, 1080, 1200, 1600],
  },
  // Liga o Tailwind CSS 4 no Turbopack (o compilador do Next 16).
  // Faz o papel do antigo postcss.config.mjs que aparece em muitos tutoriais.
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
