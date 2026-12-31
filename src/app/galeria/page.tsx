import type { Metadata } from "next";
import { SOLHA_IMAGES } from "@/lib/assets";
import { FloatingWhatsApp, Footer, Header } from "@/components/layout";
import { GalleryLightbox } from "@/components/sections";

export const metadata: Metadata = {
  title: "Galería",
  description:
    "Descubre la costa, el entorno natural y el masterplan de Solhá Residencial en Dzidzantún, Yucatán.",
  alternates: {
    canonical: "/galeria",
  },
};

export default function GaleriaPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-solha-arena">
      <Header
        defaultTheme="light"
        phoneDefaultTheme="dark"
        dynamicScrollTheme={false}
        phoneDynamicScrollTheme={false}
      />

      <main
        id="main-content"
        data-header-theme="light"
        className="w-full flex-1 bg-solha-arena px-5 pt-[130px] pb-20 tablet:px-[30px] tablet:pt-[150px] tablet:pb-[100px]"
      >
        <div
          id="ontop"
          className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10"
        >
          <h1 className="solha-h1 text-center text-solha-navy">Galería</h1>
          <GalleryLightbox images={SOLHA_IMAGES.gallery} />
        </div>
      </main>

      <Footer variant="sunset" />
      <FloatingWhatsApp visible />
    </div>
  );
}
