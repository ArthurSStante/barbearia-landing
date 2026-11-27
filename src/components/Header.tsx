import { autoria, barbearia, linksMenu, mensagemWhatsApp } from "@/data";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import WhatsAppButton from "./WhatsAppButton";

/** Cabeçalho fixo no topo: logo, menu âncora e botão "Agendar". */
export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-ink/85 backdrop-blur">
      {/* Faixa discreta avisando que o site é um modelo. Fica DENTRO do header fixo,
          então a altura total do header passa a ser 1.75rem (faixa) + 4.5rem (menu) = 6.25rem.
          Se mudar a altura daqui, ajuste o pt-25 do Hero e o scroll-margin-top do globals.css. */}
      <p className="flex h-7 items-center justify-center overflow-hidden whitespace-nowrap border-b border-line/60 bg-ink-soft px-2 text-[10px] text-muted sm:text-xs">
        {autoria.aviso}
      </p>
      {/* `relative` serve de referência para o painel do menu mobile (absolute). */}
      <div className="relative mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 md:px-6">
        {/* whitespace-nowrap: impede o nome de quebrar em duas linhas.
            No celular a fonte é um pouco menor para o nome completo caber ao lado dos botões. */}
        <a
          href="#inicio"
          className="whitespace-nowrap font-display text-lg font-bold text-cream sm:text-xl sm:tracking-wide lg:text-2xl"
        >
          <Logo compactoEmTelaPequena />
          <span className="sr-only"> – voltar ao início</span>
        </a>

        {/* Menu do desktop (escondido no celular) */}
        <nav aria-label="Menu principal" className="hidden md:block">
          <ul className="flex items-center gap-5 lg:gap-8">
            {linksMenu.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-cream/90 transition-colors hover:text-gold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppButton
            mensagem={mensagemWhatsApp}
            texto="Agendar"
            contexto={`horário na ${barbearia.nome} pelo WhatsApp`}
            tamanho="sm"
          />
          {/* O menu mobile recebe os links e o botão prontos daqui (componente do servidor),
              assim o JavaScript enviado ao navegador fica pequeno. */}
          <MobileMenu links={linksMenu}>
            <WhatsAppButton
              mensagem={mensagemWhatsApp}
              texto="Agendar pelo WhatsApp"
              tamanho="lg"
              className="w-full"
            />
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
