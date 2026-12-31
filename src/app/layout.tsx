import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { MotionProvider } from "@/components/animations";
import { GrainOverlay } from "@/components/layout";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://solha.mx"),
  title: {
    default: "Solhá",
    template: "%s | Solhá",
  },
  description:
    "Solhá es un desarrollo inspirado en la calma, la belleza y la pureza del entorno natural de Dzidzantún, Yucatán.",
  icons: {
    icon: "/images/brand/favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Solhá",
    title: "Solhá",
    description:
      "Solhá es un desarrollo inspirado en la calma, la belleza y la pureza del entorno natural de Dzidzantún, Yucatán.",
    locale: "es_MX",
    url: "https://solha.mx/",
    images: [
      {
        url: "/images/hero/home-coast.png",
        width: 2048,
        height: 1767,
        alt: "Solhá Residencial en Dzidzantún, Yucatán",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solhá",
    description:
      "Solhá es un desarrollo inspirado en la calma, la belleza y la pureza del entorno natural de Dzidzantún, Yucatán.",
    images: ["/images/hero/home-coast.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-solha-body text-solha-navy font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[20] focus:rounded-cta focus:bg-solha-navy focus:px-4 focus:py-2 focus:text-solha-arena"
        >
          Ir al contenido principal
        </a>
        <MotionProvider>
          <GrainOverlay />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
