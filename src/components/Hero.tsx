import Image from "next/image";
import { barbearia, imagemHero, mensagemWhatsApp } from "@/data";
import { classesBotao } from "@/lib/botao";
import WhatsAppButton from "./WhatsAppButton";

/** Primeira dobra: contém o ÚNICO h1 da página e a chamada principal para o WhatsApp. */
export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-25"
    >
      {/* Foto de fundo. `preload` (substituto do antigo `priority` no Next 16)
          carrega esta imagem primeiro, pois é a maior coisa visível ao abrir o site.
          Use preload em UMA imagem só; se houver outras importantes, prefira fetchPriority="high". */}
      <Image
        src={imagemHero.src}
        alt={imagemHero.alt}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      {/* Película escura por cima da foto para o texto ficar legível (contraste AA).
          No celular e no tablet o texto ocupa quase toda a largura, então escurece por igual;
          a partir de lg o texto fica à esquerda e a foto aparece mais à direita. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-ink/80 via-ink/85 to-ink lg:bg-linear-to-r lg:from-ink lg:via-ink/85 lg:to-ink/30"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-20 md:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            {barbearia.nome} · {barbearia.endereco.cidade}
          </p>
          <h1
            id="titulo-hero"
            className="mt-5 font-display text-4xl font-bold leading-tight text-cream sm:text-5xl lg:text-6xl"
          >
            Estilo na régua, <span className="text-gold">barba na navalha.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
            {barbearia.descricao}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton mensagem={mensagemWhatsApp} texto="Agendar pelo WhatsApp" tamanho="lg" />
            <a href="#servicos" className={classesBotao("claro", "lg")}>
              Ver serviços e preços
            </a>
          </div>

          {/* Pequenos números de credibilidade (valores em src/data.ts) */}
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
            <div>
              <dt className="text-xs text-muted">Desde</dt>
              <dd className="font-display text-2xl font-bold text-gold">{barbearia.anoFundacao}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Clientes</dt>
              <dd className="font-display text-2xl font-bold text-gold">{barbearia.clientesAtendidos}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Avaliação</dt>
              <dd className="font-display text-2xl font-bold text-gold">
                {barbearia.avaliacao}
                {/* A estrela é só visual; o leitor de tela ouve "4,9 de 5". */}
                <span aria-hidden="true">★</span>
                <span className="sr-only"> de 5</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
