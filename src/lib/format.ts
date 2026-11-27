// Formata número como moeda brasileira: 60 -> "R$ 60,00".
const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatarPreco(valor: number): string {
  return moeda.format(valor);
}

// Formata minutos: 40 -> "40 min", 70 -> "1h10", 150 -> "2h30".
export function formatarDuracao(minutos: number): string {
  if (minutos < 60) return `${minutos} min`;
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, "0")}`;
}
