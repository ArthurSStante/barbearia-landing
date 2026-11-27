import { barbearia, mensagemWhatsApp } from "@/data";
import { linkWhatsApp } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

/**
 * Botão redondo do WhatsApp fixo no canto inferior direito, visível em toda a página.
 * Não usa o WhatsAppButton porque é só um ícone (sem texto) e tem formato próprio.
 */
export default function WhatsAppFloat() {
  return (
    <a
      href={linkWhatsApp(mensagemWhatsApp)}
      target="_blank"
      rel="noopener noreferrer"
      // Só tem ícone, então o aria-label é o que o leitor de tela anuncia.
      aria-label={`Agendar na ${barbearia.nome} pelo WhatsApp (abre em nova aba)`}
      className="fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-gold text-ink shadow-lg shadow-black/50 transition-transform hover:scale-105 hover:bg-gold-light md:bottom-8 md:right-8"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
