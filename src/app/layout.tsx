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
  title: "Solhá",
  description:
    "Solhá es un desarrollo inspirado en la calma, la belleza y la pureza del entorno natural de Dzidzantún, Yucatán.",
  icons: {
    icon: "/images/brand/favicon.png",
  },
  openGraph: {
    type: "website",
    title: "Solhá",
    description:
      "Solhá es un desarrollo inspirado en la calma, la belleza y la pureza del entorno natural de Dzidzantún, Yucatán.",
    locale: "es_MX",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solhá",
    description:
      "Solhá es un desarrollo inspirado en la calma, la belleza y la pureza del entorno natural de Dzidzantún, Yucatán.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-solha-body text-solha-navy font-sans">
        <MotionProvider>
          <GrainOverlay />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
