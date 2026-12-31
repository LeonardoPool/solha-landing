import Image from "next/image";
import { SOLHA_IMAGES, SOLHA_LINKS } from "@/lib/assets";
import { Parallax, ScrollIndicator } from "@/components/animations";
import { AnimatedButton } from "@/components/ui";

/**
 * Hero 50/50 de `/inversion` (izquierda azul marino `#203F56`, derecha playa aérea con parallax).
 */
export function InversionHeroSection() {
  return (
    <section className="flex w-full flex-col bg-solha-navy tablet:h-screen tablet:min-h-[680px] tablet:flex-row">
      {/* Columna izquierda oscura */}
      <div className="flex w-full flex-col justify-between gap-7 bg-solha-navy px-5 pt-[130px] pb-10 tablet:h-full tablet:w-1/2 tablet:px-[30px] tablet:pt-[150px] tablet:pb-[30px]">
        <div className="max-w-[660px]">
          <h1 className="solha-h1 text-solha-arena">
            Invierte en un destino con futuro
          </h1>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="flex max-w-[560px] flex-col items-start gap-6">
            <div className="space-y-4">
              <p className="solha-body text-solha-arena">
                Dzidzantún se está consolidando como una de las zonas con mayor
                proyección de crecimiento en la costa yucateca. Su cercanía con
                las playas, el bajo costo por metro cuadrado y el desarrollo de
                nuevas vías y servicios convierten a Solhá en una inversión
                inteligente.
              </p>
              <p className="solha-body text-solha-arena">
                Aquí, cada lote representa una oportunidad real de crecimiento
                patrimonial.
              </p>
            </div>
            <AnimatedButton
              label="Cotizar Ahora"
              href={SOLHA_LINKS.routes.cotizador}
              variant="arena"
              withStarburst
            />
          </div>

          <ScrollIndicator variant="arena" href="#ontop" />
        </div>
      </div>

      {/* Columna derecha: playa aérea full-bleed */}
      <div className="relative h-[420px] w-full overflow-hidden bg-solha-arena tablet:h-full tablet:w-1/2">
        <Parallax className="h-[115%] w-full">
          <div className="relative h-full w-full">
            <Image
              src={SOLHA_IMAGES.hero.inversionBeach.src}
              alt={SOLHA_IMAGES.hero.inversionBeach.alt}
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
