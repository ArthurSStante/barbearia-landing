import { agendamentoUrl } from "@/data";
import { classesBotao, type TamanhoBotao, type VarianteBotao } from "@/lib/botao";
import { CalendarIcon } from "./icons";

type Props = {
  /** Texto visível do botão. */
  texto: string;
  /**
   * Complemento opcional para leitores de tela, lido DEPOIS do texto visível
   * (ex.: texto "Agendar" + contexto "Corte masculino"). O nome lido sempre
   * começa pelo texto visível, para quem usa comando de voz.
   */
  contexto?: string;
  variante?: VarianteBotao;
  tamanho?: TamanhoBotao;
  className?: string;
};

/**
 * Botão "Agendar": leva à página de agendamento online (endereço em src/data.ts).
 * Abre na mesma aba, porque agendar é a continuação natural do site;
 * o visitante volta com o botão "voltar" do navegador.
 */
export default function AgendarButton({
  texto,
  contexto,
  variante = "solid",
  tamanho = "md",
  className = "",
}: Props) {
  return (
    <a
      href={agendamentoUrl}
      aria-label={contexto ? `${texto} ${contexto}` : undefined}
      className={`${classesBotao(variante, tamanho)} ${className}`}
    >
      <CalendarIcon className={tamanho === "lg" ? "size-5" : "size-4"} />
      {texto}
    </a>
  );
}
