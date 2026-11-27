import { autoria, barbearia, linksMenu, mensagemWhatsApp, redesSociais, type RedeSocial } from "@/data";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "./icons";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";

// Liga o nome da rede social ao ícone correspondente.
const iconeRede: Record<RedeSocial["nome"], React.ComponentType<{ className?: string }>> = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  TikTok: TikTokIcon,
};

/** Rodapé com contato, redes sociais e atalhos do menu. */
export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink pb-28 pt-16 md:pb-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3 md:px-6">
        <div>
          <p className="font-display text-2xl font-bold text-cream">
            <Logo />
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{barbearia.slogan}</p>
          <WhatsAppButton
            mensagem={mensagemWhatsApp}
            texto={barbearia.telefoneExibicao}
            contexto={`– falar com a ${barbearia.nome} no WhatsApp`}
            variante="outline"
            className="mt-6"
          />
        </div>

        <nav aria-label="Links do rodapé">
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Navegação</h2>
          <ul className="mt-4 space-y-2">
            {linksMenu.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-muted transition-colors hover:text-gold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Redes sociais</h2>
          <ul className="mt-4 flex gap-3">
            {redesSociais.map((rede) => {
              const Icone = iconeRede[rede.nome];
              return (
                <li key={rede.nome}>
                  {/* Links de exemplo ("#"): a barbearia é fictícia e não tem redes reais. */}
                  <a
                    href={rede.url}
                    aria-label={`${rede.nome} da ${barbearia.nome} (link de exemplo)`}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-line text-cream transition-colors hover:border-gold hover:text-gold"
                  >
                    <Icone className="size-5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl space-y-2 border-t border-line px-4 pt-6 text-xs text-muted md:px-6">
        {/* Aviso de portfólio com link para o site de quem desenvolveu. */}
        <p>
          <a
            href={autoria.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cream underline underline-offset-2 hover:text-gold"
          >
            {autoria.aviso}
            <span className="sr-only"> (abre o portfólio em nova aba)</span>
          </a>
        </p>
        <p>
          © {barbearia.nome} (marca fictícia). Fotos:{" "}
          <a
            href="https://unsplash.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Unsplash, banco de fotos gratuitas (abre em nova aba)"
            className="underline underline-offset-2 hover:text-gold"
          >
            Unsplash
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
