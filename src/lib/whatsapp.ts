import { barbearia } from "@/data";

/**
 * Monta o link do WhatsApp com mensagem pronta.
 * Ex.: https://wa.me/5511999999999?text=Ol%C3%A1...
 * encodeURIComponent troca espaços, acentos e símbolos por códigos seguros para URL.
 */
export function linkWhatsApp(mensagem: string): string {
  return `https://wa.me/${barbearia.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
