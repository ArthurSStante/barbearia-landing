import { classesBotao, type TamanhoBotao, type VarianteBotao } from "@/lib/botao";
import { linkWhatsApp } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

type Props = {
  /** Mensagem pronta que já aparece digitada no WhatsApp. */
  mensagem: string;
  /** Texto visível do botão. */
  texto: string;
  /**
   * Complemento opcional para leitores de tela, lido DEPOIS do texto visível
   * (ex.: texto "Agendar" + contexto "Corte masculino pelo WhatsApp").
   * O nome lido sempre começa pelo texto visível, para quem usa comando de voz
   * conseguir dizer "clicar Agendar" e acionar o botão.
   */
  contexto?: string;
  variante?: VarianteBotao;
  tamanho?: TamanhoBotao;
  className?: string;
};

/** Botão/link padrão para o WhatsApp. Abre em nova aba com a mensagem pronta. */
export default function WhatsAppButton({
  mensagem,
  texto,
  contexto,
  variante = "solid",
  tamanho = "md",
  className = "",
}: Props) {
  const nomeAcessivel = `${texto}${contexto ? ` ${contexto}` : ""} (abre o WhatsApp em nova aba)`;
  return (
    <a
      href={linkWhatsApp(mensagem)}
      target="_blank"
      // noopener/noreferrer: a nova aba não consegue controlar esta página (segurança).
      rel="noopener noreferrer"
      aria-label={nomeAcessivel}
      className={`${classesBotao(variante, tamanho)} ${className}`}
    >
      <WhatsAppIcon className={tamanho === "lg" ? "size-5" : "size-4"} />
      {texto}
    </a>
  );
}
