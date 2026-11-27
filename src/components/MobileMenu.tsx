"use client";
// Este é o único componente que roda no navegador ("use client"),
// porque precisa guardar estado (menu aberto/fechado) e ouvir a tecla Esc.
// Ele NÃO importa o data.ts: recebe os links e o botão do Header, para não
// mandar todo o conteúdo do site no JavaScript do navegador.

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { LinkMenu } from "@/data";

type Props = {
  links: LinkMenu[];
  /** Conteúdo extra no fim do menu (o botão de agendar). */
  children?: ReactNode;
};

export default function MobileMenu({ links, children }: Props) {
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef<HTMLButtonElement>(null);

  // Enquanto o menu está aberto, Esc fecha e devolve o foco ao botão hambúrguer.
  useEffect(() => {
    if (!aberto) return;
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
    }
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    // md:hidden = só aparece no celular; no desktop o menu fica no Header.
    <div className="md:hidden">
      <button
        ref={botaoRef}
        type="button"
        onClick={() => setAberto((v) => !v)}
        // aria-expanded diz ao leitor de tela se o menu está aberto ou fechado;
        // aria-controls aponta para o id do painel que o botão controla.
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        aria-label="Menu"
        className="inline-flex size-11 items-center justify-center rounded-md text-cream hover:text-gold"
      >
        {/* Três barras que viram um "X" quando o menu abre */}
        <span aria-hidden="true" className="relative block h-4 w-6">
          <span
            className={`absolute left-0 h-0.5 w-6 bg-current transition-transform ${aberto ? "top-[7px] rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute left-0 top-[7px] h-0.5 w-6 bg-current transition-opacity ${aberto ? "opacity-0" : ""}`}
          />
          <span
            className={`absolute left-0 h-0.5 w-6 bg-current transition-transform ${aberto ? "top-[7px] -rotate-45" : "top-[14px]"}`}
          />
        </span>
      </button>

      {/* `hidden` tira o painel da tela E da navegação por teclado quando fechado. */}
      <nav
        id="menu-mobile"
        aria-label="Menu principal"
        hidden={!aberto}
        className="absolute inset-x-0 top-full border-b border-line bg-ink/95 backdrop-blur"
      >
        <ul className="flex flex-col px-4 py-4">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                // Fecha o menu ao escolher uma seção.
                onClick={() => setAberto(false)}
                className="block rounded-md px-2 py-3 text-lg text-cream hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
          {children && <li className="mt-3">{children}</li>}
        </ul>
      </nav>
    </div>
  );
}
