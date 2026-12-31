import Image from "next/image";
import { SOLHA_IMAGES, SOLHA_LINKS } from "@/lib/assets";
import { Parallax, ScrollIndicator } from "@/components/animations";
import { AnimatedButton } from "@/components/ui";

/**
 * Hero principal de `/` (50/50 split en Tablet/Desktop `100vh`, apilado en Phone `<= 809.98px`).
 * Se inserta dentro de `StickyHeroCurtain` para lograr el efecto cortina + parallax `-15%`.
 */
export function HomeHero() {
  return (
    <section className="flex w-full flex-col bg-solha-arena tablet:h-screen tablet:min-h-[680px] tablet:flex-row">
      {/* Columna izquierda: texto + CTA + ScrollIndicator */}
      <div className="flex w-full flex-col justify-between gap-7 bg-solha-arena px-5 pt-[130px] pb-8 tablet:h-full tablet:w-1/2 tablet:px-[30px] tablet:pt-[150px] tablet:pb-[30px]">
        <div className="max-w-[660px]">
          <h1 className="solha-h1 text-solha-navy">
            Un refugio donde la tierra y el mar se encuentran en perfecta
            armonía.
          </h1>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="flex max-w-[560px] flex-col items-start gap-6">
            <p className="solha-body text-solha-navy">
              Solhá es un desarrollo inspirado en la calma, la belleza y la
              pureza del entorno natural de Dzidzantún, Yucatán.
            </p>
            <AnimatedButton
              label="Cotizar Ahora"
              href={SOLHA_LINKS.routes.cotizador}
              variant="navy"
              withStarburst
            />
          </div>

          <ScrollIndicator variant="navy" href="#ontop" />
        </div>
      </div>

      {/* Columna derecha: fotografía aérea full-bleed con parallax -15% */}
      <div className="relative h-[332px] w-full overflow-hidden bg-solha-arena tablet:h-full tablet:w-1/2">
        <Parallax className="h-[115%] w-full">
          <div className="relative h-full w-full">
            <Image
              src={SOLHA_IMAGES.hero.homeCoast.src}
              alt={SOLHA_IMAGES.hero.homeCoast.alt}
              fill
              priority
              sizes="(max-width: 809px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </Parallax>
      </div>
    </section>
  );
}
