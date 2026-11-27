import Image from "next/image";
import { barbearia, barbeiros, imagemSobre } from "@/data";
import SectionTitle from "./SectionTitle";

/** Sobre a barbearia + equipe de barbeiros. */
export default function About() {
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Bloco 1: texto + foto (empilha no celular, lado a lado no desktop) */}
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle
              id="titulo-sobre"
              sobretitulo="Nossa história"
              titulo="Tradição com navalha afiada"
              alinhamento="esquerda"
            />
            <div className="space-y-4 leading-relaxed text-muted">
              <p>
                A {barbearia.nome} nasceu em {barbearia.anoFundacao} com uma ideia simples: resgatar o
                ritual da barbearia clássica sem abrir mão das técnicas modernas.
              </p>
              <p>
                Aqui você encontra toalha quente, navalha bem afiada, cerveja gelada e uma equipe que
                escuta antes de cortar. Cada atendimento é feito com hora marcada, para você não perder
                tempo esperando.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line">
            <Image
              src={imagemSobre.src}
              alt={imagemSobre.alt}
              fill
              // Celular: largura total; a partir de md ocupa ~metade (máx. ~540px).
              sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Bloco 2: barbeiros */}
        <h3 className="mt-20 text-center font-display text-2xl font-bold text-cream md:text-3xl">
          Conheça os barbeiros
        </h3>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {barbeiros.map((b) => (
            <li key={b.nome} className="overflow-hidden rounded-2xl border border-line bg-ink-card">
              <div className="relative aspect-square">
                <Image
                  src={b.foto.src}
                  alt={b.foto.alt}
                  fill
                  // 3 colunas no desktop (máx. ~360px cada), 2 no tablet, 1 no celular.
                  sizes="(min-width: 1152px) 360px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover grayscale transition duration-500 hover:grayscale-0"
                />
              </div>
              <div className="p-6">
                <h4 className="font-display text-xl font-bold text-cream">{b.nome}</h4>
                <p className="mt-1 text-sm font-semibold text-gold">{b.especialidade}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{b.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
