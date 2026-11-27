/*
 * Classes do Tailwind dos botões do site, num lugar só.
 * Use classesBotao("solid" | "outline" | "claro", "sm" | "md" | "lg").
 */

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors";

const variantes = {
  // Texto preto sobre dourado: garante contraste AA (nunca branco sobre dourado).
  solid: "bg-gold text-ink hover:bg-gold-light",
  outline: "border border-gold text-gold hover:bg-gold hover:text-ink",
  // Borda clara discreta, para um botão secundário ao lado do dourado.
  claro: "border border-cream/40 text-cream hover:border-gold hover:text-gold",
};

const tamanhos = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export type VarianteBotao = keyof typeof variantes;
export type TamanhoBotao = keyof typeof tamanhos;

export function classesBotao(variante: VarianteBotao = "solid", tamanho: TamanhoBotao = "md"): string {
  return `${base} ${variantes[variante]} ${tamanhos[tamanho]}`;
}
