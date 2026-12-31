import type { Metadata } from "next";
import { StickyHeroCurtain } from "@/components/animations";
import { FloatingWhatsApp, Footer, Header } from "@/components/layout";
import {
  InversionHeroSection,
  InversionUseCasesSection,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "Inversión",
  description:
    "Invierte en Dzidzantún, Yucatán: alta plusvalía natural cerca de las playas de la costa yucateca.",
  alternates: {
    canonical: "/inversion",
  },
};

export default function InversionPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-solha-body">
      <Header
        defaultTheme="dark"
        phoneDefaultTheme="light"
        dynamicScrollTheme
        phoneDynamicScrollTheme={false}
      />

      <main id="main-content" className="w-full flex-1">
        <StickyHeroCurtain
          hero={<InversionHeroSection />}
          heroHeaderTheme="dark"
          curtainHeaderTheme="light"
          curtainClassName="bg-solha-arena"
        >
          <InversionUseCasesSection />
        </StickyHeroCurtain>
      </main>

      <Footer variant="inversion" />
      <FloatingWhatsApp visible />
    </div>
  );
}
