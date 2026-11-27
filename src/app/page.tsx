import About from "@/components/About";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Hours from "@/components/Hours";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      {/* Link "pular para o conteúdo": invisível até receber foco pelo Tab.
          Permite a quem usa teclado pular o menu e ir direto ao conteúdo. */}
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Pular para o conteúdo
      </a>

      <Header />

      {/* tabIndex={-1} permite que o <main> receba o foco ao usar o link acima. */}
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <Hours />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
