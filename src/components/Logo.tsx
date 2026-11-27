import { barbearia } from "@/data";

type Props = {
  /** Esconde a primeira parte do nome no celular (usado no Header, onde o espaço é curto). */
  compactoNoCelular?: boolean;
};

/**
 * Nome da barbearia com a ÚLTIMA palavra em dourado ("Barbearia" + "Navalha").
 * O nome vem de src/data.ts, então trocar lá já atualiza o Header e o Footer.
 */
export default function Logo({ compactoNoCelular = false }: Props) {
  const nome = barbearia.nome;
  const corte = nome.lastIndexOf(" ");
  // Nome de uma palavra só: tudo fica dourado.
  const inicio = corte === -1 ? "" : nome.slice(0, corte + 1);
  const destaque = corte === -1 ? nome : nome.slice(corte + 1);

  return (
    <>
      {inicio && (
        // sr-only no celular: some da tela, mas o leitor de tela ainda lê o nome completo.
        <span className={compactoNoCelular ? "sr-only md:not-sr-only" : undefined}>{inicio}</span>
      )}
      <span className="text-gold">{destaque}</span>
    </>
  );
}
