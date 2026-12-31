import type { Metadata } from "next";
import { StickyHeroCurtain } from "@/components/animations";
import { FloatingWhatsApp, Footer, Header } from "@/components/layout";
import {
  HomeAmenitiesSection,
  HomeHero,
  HomeIntroKpiSection,
  HomeLocationIntroSection,
  HomeVideoCardsSection,
  YucatanMapSection,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "Solhá",
  description:
    "Solhá es un desarrollo inspirado en la calma, la belleza y la pureza del entorno natural de Dzidzantún, Yucatán.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-solha-body">
      <Header defaultTheme="light" dynamicScrollTheme />

      <main id="main-content" className="w-full flex-1">
        <StickyHeroCurtain
          hero={<HomeHero />}
          heroHeaderTheme="light"
          curtainHeaderTheme="dark"
          curtainClassName="bg-solha-navy"
        >
          <HomeIntroKpiSection />
          <HomeVideoCardsSection />
          <HomeLocationIntroSection />
          <YucatanMapSection />
          <HomeAmenitiesSection />
        </StickyHeroCurtain>
      </main>

      <Footer variant="sunset" />
      <FloatingWhatsApp visible />
    </div>
  );
}
