import type { Metadata } from "next";
import { StickyHeroCurtain } from "@/components/animations";
import { FloatingWhatsApp, Footer, Header } from "@/components/layout";
import { ContactFormSection, ContactHeroSection } from "@/components/sections";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contáctanos para resolver tus dudas y recibir información sobre lotes en Solhá Residencial, Dzidzantún, Yucatán.",
  alternates: {
    canonical: "/contacto",
  },
};

export default function ContactoPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-solha-body">
      <Header
        defaultTheme="light"
        phoneDefaultTheme="light"
        dynamicScrollTheme
        phoneDynamicScrollTheme={false}
      />

      <main id="main-content" className="w-full flex-1">
        <StickyHeroCurtain
          hero={<ContactHeroSection />}
          heroHeaderTheme="light"
          curtainHeaderTheme="dark"
          curtainClassName="bg-solha-navy"
        >
          <ContactFormSection />
        </StickyHeroCurtain>
      </main>

      {/* Fiel a auditoría: /contacto NO muestra banner CTA en footer ni FAB de WhatsApp */}
      <Footer variant="minimal" />
      <FloatingWhatsApp visible={false} />
    </div>
  );
}
