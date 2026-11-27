import { depoimentos } from "@/data";
import { StarIcon } from "./icons";
import SectionTitle from "./SectionTitle";

/** Depoimentos de clientes com nota em estrelas. */
export default function Testimonials() {
  return (
    <section id="depoimentos" aria-labelledby="titulo-depoimentos" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionTitle
          id="titulo-depoimentos"
          sobretitulo="Quem já sentou na cadeira"
          titulo="Depoimentos"
        />

        <ul className="grid gap-5 md:grid-cols-2">
          {depoimentos.map((d) => (
            <li key={d.nome} className="rounded-2xl border border-line bg-ink-card p-6 md:p-8">
              <figure>
                {/* As estrelas são só visuais; o leitor de tela ouve "Nota 5 de 5". */}
                <p className="flex gap-1 text-gold" aria-label={`Nota ${d.nota} de 5`} role="img">
                  {Array.from({ length: 5 }, (_, i) => (
                    <StarIcon key={i} className={`size-4 ${i < d.nota ? "" : "opacity-25"}`} />
                  ))}
                </p>
                <blockquote className="mt-4 font-display text-lg italic leading-relaxed text-cream">
                  “{d.texto}”
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold text-cream">{d.nome}</span>
                  <span className="text-muted"> · {d.servico}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
