import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { barbearia, imagemHero } from "@/data";
import "./globals.css";

// next/font baixa as fontes no build e serve do próprio site (sem depender do Google em tempo real).
// Cada fonte vira uma variável CSS usada no globals.css (font-sans / font-display).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  // Inclui a versão itálica de verdade (usada nos depoimentos), em vez de o navegador "entortar" a normal.
  style: ["normal", "italic"],
  display: "swap",
});

// Texto que aparece na aba do navegador e ao compartilhar o link. A cidade vem de src/data.ts.
const { cidade } = barbearia.endereco;
const titulo = `${barbearia.nome} | Barbearia em ${cidade} – Corte e Barba`;
const descricao = `Site modelo de barbearia (projeto fictício de portfólio): corte, barba na navalha e degradê em ${cidade}.`;

// Título, descrição e prévia ao compartilhar o link (Open Graph: WhatsApp, Facebook etc.).
export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  // Site fictício: pede ao Google e outros buscadores para não indexar a página nem seguir os links.
  robots: { index: false, follow: false },
  openGraph: {
    title: titulo,
    description: descricao,
    type: "website",
    locale: "pt_BR",
    siteName: barbearia.nome,
    images: [{ url: imagemHero.src, alt: imagemHero.alt }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior="smooth": avisa o Next que o site usa rolagem suave,
    // para ele desligá-la durante trocas de rota (evita animação indesejada).
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${playfair.variable} antialiased`}
    >
      <body className="bg-ink font-sans text-cream">{children}</body>
    </html>
  );
}
