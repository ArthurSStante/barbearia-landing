import Image from "next/image";
import { galeria } from "@/data";
import SectionTitle from "./SectionTitle";

/** Grade de fotos de cortes. As imagens carregam sob demanda (lazy, padrão do next/image). */
export default function Gallery() {
  return (
    <section id="galeria" aria-labelledby="titulo-galeria" className="bg-ink-soft py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionTitle
          id="titulo-galeria"
          sobretitulo="Portfólio"
          titulo="Galeria de cortes"
          descricao="Um pouco do que sai da nossa cadeira todos os dias."
        />

        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {galeria.map((foto) => (
            <li key={foto.src} className="group relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                // `sizes` informa a largura de cada foto conforme a tela (2, 3 ou 4 colunas),
                // assim o navegador baixa só o tamanho necessário.
                sizes="(min-width: 1152px) 270px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
