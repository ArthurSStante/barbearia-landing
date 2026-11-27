type Props = {
  /** id do <h2>: a <section> usa aria-labelledby apontando para ele. */
  id: string;
  /** Texto pequeno acima do título (ex.: "Tabela de preços"). */
  sobretitulo: string;
  titulo: string;
  descricao?: string;
  alinhamento?: "centro" | "esquerda";
};

/** Título padrão das seções (h2). O único h1 da página fica no Hero. */
export default function SectionTitle({
  id,
  sobretitulo,
  titulo,
  descricao,
  alinhamento = "centro",
}: Props) {
  const centro = alinhamento === "centro";
  return (
    <div className={`mb-10 md:mb-14 ${centro ? "mx-auto max-w-2xl text-center" : "max-w-xl"}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{sobretitulo}</p>
      <h2 id={id} className="mt-3 font-display text-3xl font-bold text-cream md:text-4xl lg:text-5xl">
        {titulo}
      </h2>
      {/* Filete dourado decorativo */}
      <span
        aria-hidden="true"
        className={`mt-5 block h-px w-16 bg-gold ${centro ? "mx-auto" : ""}`}
      />
      {descricao && <p className="mt-5 text-base leading-relaxed text-muted">{descricao}</p>}
    </div>
  );
}
