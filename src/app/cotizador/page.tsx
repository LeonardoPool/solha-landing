import type { Metadata } from "next";
import { FloatingWhatsApp, Footer, Header } from "@/components/layout";
import { CotizadorPreview } from "@/components/sections";

export const metadata: Metadata = {
  title: "Cotizador",
  description:
    "Explora las zonas y lotes de Solhá Residencial en Dzidzantún, Yucatán.",
  alternates: {
    canonical: "/cotizador",
  },
};

export default function CotizadorPage() {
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
          className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-7"
        >
          <h1 className="solha-h1 text-center text-solha-navy">Cotizador</h1>
          <CotizadorPreview mode="static-preview" />
        </div>
      </main>

      <Footer variant="sunset" />
      <FloatingWhatsApp visible />
    </div>
  );
}
