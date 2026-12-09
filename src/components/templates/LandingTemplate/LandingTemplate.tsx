import { AboutSection } from "@/components/organisms/AboutSection";
import { BlogSection } from "@/components/organisms/BlogSection";
import { CasesCarousel } from "@/components/organisms/CasesCarousel";
import { ClientsMarquee } from "@/components/organisms/ClientsMarquee";
import { ContactSection } from "@/components/organisms/ContactSection";
import { Footer } from "@/components/organisms/Footer";
import { Header } from "@/components/organisms/Header";
import { QuoteSimulator } from "@/components/organisms/QuoteSimulator";
import { ServicesExplorer } from "@/components/organisms/ServicesExplorer";
import { SmoothScroll } from "@/components/organisms/SmoothScroll";
import { StatsBand } from "@/components/organisms/StatsBand";
import { TerrainStory } from "@/components/organisms/TerrainStory";
import { WhatsAppFloat } from "@/components/organisms/WhatsAppFloat";

export function LandingTemplate() {
  return (
    <SmoothScroll>
      <a
        href="#conteudo"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-green-900 px-5 py-3 font-medium text-white focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <TerrainStory />
        <StatsBand />
        <AboutSection />
        <ServicesExplorer />
        <QuoteSimulator />
        <CasesCarousel />
        <ClientsMarquee />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </SmoothScroll>
  );
}
