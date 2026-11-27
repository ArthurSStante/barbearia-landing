import type { NextConfig } from "next";
// Caminho relativo (e não "@/lib/...") porque este arquivo fica fora da pasta src.
import { UNSPLASH_QUERY } from "./src/lib/unsplash";

const nextConfig: NextConfig = {
  images: {
    // Só libera imagens remotas do Unsplash, e só com a query usada em src/lib/unsplash.ts.
    // Isso impede que alguém use o otimizador de imagens do site com URLs quaisquer.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-**",
        search: UNSPLASH_QUERY,
      },
    ],
    // As fotos de origem têm 1600px; não adianta o Next gerar versões maiores que isso.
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
