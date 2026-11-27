import { mensagens, servicos } from "@/data";
import { formatarDuracao, formatarPreco } from "@/lib/format";
import { ClockIcon } from "./icons";
import SectionTitle from "./SectionTitle";
import WhatsAppButton from "./WhatsAppButton";

/** Cards de serviços com preço, duração e botão de agendamento. */
export default function Services() {
  return (
    <section id="servicos" aria-labelledby="titulo-servicos" className="bg-ink-soft py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionTitle
          id="titulo-servicos"
          sobretitulo="Tabela de preços"
          titulo="Serviços"
          descricao="Escolha o serviço e agende direto pelo WhatsApp. Pagamento no Pix, débito ou crédito."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicos.map((s) => (
            <li
              key={s.id}
              className={`relative flex flex-col rounded-2xl border bg-ink-card p-6 ${
                s.destaque ? "border-gold" : "border-line"
              }`}
            >
              {s.destaque && (
                <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
                  Mais pedido
                </span>
              )}
              <h3 className="font-display text-xl font-bold text-cream">{s.nome}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.descricao}</p>

              <div className="mt-6 flex items-end justify-between">
                <p className="font-display text-3xl font-bold text-gold">{formatarPreco(s.preco)}</p>
                <p className="flex items-center gap-1 text-sm text-muted">
                  <ClockIcon />
                  <span className="sr-only">Duração aproximada:</span>
                  {formatarDuracao(s.duracaoMin)}
                </p>
              </div>

              <WhatsAppButton
                mensagem={mensagens.agendarServico(s.nome)}
                texto="Agendar"
                contexto={`${s.nome} pelo WhatsApp`}
                variante={s.destaque ? "solid" : "outline"}
                className="mt-6 w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
