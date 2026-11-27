import {
  barbearia,
  enderecoCompleto,
  enderecoLinha1,
  enderecoLinha2,
  horarios,
  mapaEmbedUrl,
  mapaLinkUrl,
  mensagens,
} from "@/data";
import { classesBotao } from "@/lib/botao";
import { MapPinIcon } from "./icons";
import SectionTitle from "./SectionTitle";
import WhatsAppButton from "./WhatsAppButton";

/** Horários de funcionamento + endereço + mapa do Google. */
export default function Hours() {
  return (
    <section id="horarios" aria-labelledby="titulo-horarios" className="bg-ink-soft py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionTitle
          id="titulo-horarios"
          sobretitulo="Venha nos visitar"
          titulo="Horários e localização"
        />

        <div className="grid gap-8 lg:grid-cols-[2fr_3fr]">
          <div className="rounded-2xl border border-line bg-ink-card p-6 md:p-8">
            <h3 className="font-display text-xl font-bold text-cream">Funcionamento</h3>
            {/* <dl> = lista de pares "termo: valor", ideal para dia -> horário */}
            <dl className="mt-5 divide-y divide-line">
              {horarios.map((h) => (
                <div key={h.dias} className="flex justify-between gap-4 py-3">
                  <dt className="text-cream">{h.dias}</dt>
                  {/* horario null = dia fechado (definido em src/data.ts) */}
                  <dd className={h.horario ? "font-semibold text-gold" : "text-muted"}>
                    {h.horario ?? "Fechado"}
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-8 font-display text-xl font-bold text-cream">Endereço</h3>
            <address className="mt-3 flex gap-2 not-italic leading-relaxed text-muted">
              <MapPinIcon className="mt-0.5 size-5 shrink-0 text-gold" />
              <span>
                {enderecoLinha1}
                <br />
                {enderecoLinha2}
              </span>
            </address>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <WhatsAppButton
                mensagem={mensagens.agendar}
                texto="Agendar horário"
                contexto="pelo WhatsApp"
              />
              <a
                href={mapaLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Como chegar: abrir ${enderecoCompleto} no Google Maps (nova aba)`}
                className={classesBotao("outline", "md")}
              >
                <MapPinIcon className="size-4" />
                Como chegar
              </a>
            </div>
          </div>

          {/* Mapa incorporado. loading="lazy" só carrega quando o usuário rola até aqui;
              title descreve o iframe para leitores de tela. */}
          <div className="overflow-hidden rounded-2xl border border-line">
            <iframe
              src={mapaEmbedUrl}
              title={`Mapa do Google com a localização da ${barbearia.nome}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-80 w-full md:h-full md:min-h-[28rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
