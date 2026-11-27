/*
 * Fotos do Unsplash (licença livre).
 * Este arquivo é usado em dois lugares: src/data.ts (monta as URLs das fotos)
 * e next.config.ts (libera essas URLs no otimizador de imagens do Next).
 * Como os dois usam a MESMA constante, não tem como ficarem diferentes.
 */

// Tamanho/qualidade pedidos ao Unsplash. O next/image redimensiona a partir daqui.
export const UNSPLASH_QUERY = "?auto=format&fit=crop&w=1600&q=80";

/** Monta a URL de uma foto a partir do id (o trecho depois de "photo-" no link). */
export function unsplash(id: string): string {
  return `https://images.unsplash.com/photo-${id}${UNSPLASH_QUERY}`;
}
