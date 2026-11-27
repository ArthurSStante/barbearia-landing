import { barbearia } from "@/data";

type Props = {
  /**
   * Esconde a primeira parte do nome só em celulares muito estreitos (menos de 360px),
   * onde o nome completo não cabe ao lado dos botões. Usado no Header.
   */
  compactoEmTelaPequena?: boolean;
};

/**
 * Nome da barbearia com a ÚLTIMA palavra em dourado ("Barbearia" + "Navalha").
 * O nome vem de src/data.ts, então trocar lá já atualiza o Header e o Footer.
 */
export default function Logo({ compactoEmTelaPequena = false }: Props) {
  const nome = barbearia.nome;
  const corte = nome.lastIndexOf(" ");
  // Nome de uma palavra só: tudo fica dourado.
  const inicio = corte === -1 ? "" : nome.slice(0, corte + 1);
  const destaque = corte === -1 ? nome : nome.slice(corte + 1);

  return (
    <>
      {inicio && (
        // max-[359px]:sr-only: abaixo de 360px some da tela, mas o leitor de tela ainda lê o nome completo.
        <span className={compactoEmTelaPequena ? "max-[359px]:sr-only" : undefined}>{inicio}</span>
      )}
      <span className="text-gold">{destaque}</span>
    </>
  );
}
