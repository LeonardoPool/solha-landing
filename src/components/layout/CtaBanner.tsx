import Image from "next/image";
import { SOLHA_IMAGES, SOLHA_LINKS } from "@/lib/assets";
import { AnimatedButton } from "@/components/ui";

export type CtaBannerVariant = "sunset" | "inversion";

interface CtaBannerProps {
  variant?: CtaBannerVariant;
}

const BANNER_CONTENT: Record<
  CtaBannerVariant,
  {
    imageSrc: string;
    imageAlt: string;
    heading: string;
    paragraphs: string[];
  }
> = {
  sunset: {
    imageSrc: SOLHA_IMAGES.footer.sunsetBirds,
    imageAlt: "Atardecer costero con aves sobre el cielo de Yucatán",
    heading: "Invierte en un futuro de alta plusvalía.",
    paragraphs: [
      "Con más del 41 % vendido, Solhá representa una oportunidad segura para quienes buscan hacer crecer su patrimonio.",
      "Adquiere tu lote con enganche del 10 % y mensualidades desde $2,500 MXN. La zona está en pleno desarrollo, lo que garantiza una revalorización constante de tu inversión.",
    ],
  },
  inversion: {
    imageSrc: SOLHA_IMAGES.footer.inversionCoast,
    imageAlt: "Vista aérea de la costa turquesa de Yucatán",
    heading: "Plusvalía natural en crecimiento",
    paragraphs: [
      "La región norte de Yucatán continúa expandiéndose hacia la costa, generando un aumento constante en el valor de la tierra. Invertir en Solhá es adelantarte al desarrollo de una zona que pronto será referente de bienestar y conexión con la naturaleza.",
      "Tu terreno no solo gana valor: te acerca a un estilo de vida más libre, auténtico y en armonía con el entorno.",
    ],
  },
};

/**
 * Banner fotográfico de llamada a la acción sobre el Footer.
 * - Variante `sunset`: usado en `/`, `/cotizador` y `/galeria`.
 * - Variante `inversion`: usado en `/inversion`.
 * - Todos los CTA «Cotizar ahora» dirigen unificadamente a `/cotizador`.
 */
export function CtaBanner({ variant = "sunset" }: CtaBannerProps) {
  const content = BANNER_CONTENT[variant];

  return (
    <section
      data-header-theme="dark"
      className="relative flex min-h-[540px] tablet:min-h-[660px] w-full flex-col items-center justify-center overflow-hidden px-5 py-20 tablet:px-[30px] tablet:py-[120px]"
    >
      <Image
        src={content.imageSrc}
        alt={content.imageAlt}
        fill
        sizes="100vw"
        className="object-cover object-center select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/15 to-black/35"
      />

      <div className="relative z-[1] mx-auto flex w-full max-w-[780px] flex-col items-center gap-6 text-center">
        <h2 className="solha-h1 text-solha-arena">{content.heading}</h2>
        <div className="space-y-2">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph} className="solha-body text-solha-arena">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-2">
          <AnimatedButton
            label="Cotizar ahora"
            href={SOLHA_LINKS.routes.cotizador}
            variant="arena"
            withStarburst
          />
        </div>
      </div>
    </section>
  );
}
