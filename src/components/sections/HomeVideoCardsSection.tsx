import { SOLHA_LINKS, SOLHA_VIDEOS } from "@/lib/assets";
import { SOLHA_MOTION } from "@/lib/tokens";
import { AnimatedButton, PolaroidVideoCard } from "@/components/ui";

/**
 * Sección 3 de `/`: Composición de 3 tarjetas Polaroid con video y enderezamiento ligado al scroll.
 * - Tablet/Desktop (`>= 810px`): 3 columnas con título y CTA centrados encima de la tarjeta central.
 * - Phone (`<= 809.98px`): título + CTA arriba y las 3 tarjetas apiladas en 1 columna.
 */
export function HomeVideoCardsSection() {
  return (
    <section
      id="fotos"
      data-header-theme="dark"
      className="flex w-full justify-center bg-solha-navy px-5 pt-16 pb-16 tablet:px-[50px] tablet:pt-[100px] tablet:pb-[60px]"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 tablet:grid tablet:grid-cols-3 tablet:items-start tablet:gap-8 desktop:gap-10">
        {/* Encabezado + CTA en Phone (arriba de las 3 tarjetas) */}
        <div className="flex flex-col items-center gap-6 text-center tablet:hidden">
          <h2 className="solha-h2 text-solha-arena">
            Vive la calma a unos minutos del mar
          </h2>
          <AnimatedButton
            label="Cotizar ahora"
            href={SOLHA_LINKS.routes.cotizador}
            variant="arena"
            withStarburst
          />
        </div>

        {/* Tarjeta 1 (Izquierda, -10° -> 0°) */}
        <PolaroidVideoCard
          title="Vive plenamente"
          subtitle="Disfruta de los bellos atardeceres yucatecos"
          videoSrc={SOLHA_VIDEOS.sunset.src}
          posterSrc={SOLHA_VIDEOS.sunset.poster}
          initialRotate={SOLHA_MOTION.videoCardInitialAngles.left}
          className="w-full"
        />

        {/* Columna central: Encabezado + CTA (Tablet/Desktop) + Tarjeta 2 (-5° -> 0°) */}
        <div className="flex w-full flex-col items-center gap-10 tablet:gap-12">
          <div className="hidden flex-col items-center gap-6 text-center tablet:flex">
            <h2 className="solha-h2 text-solha-arena">
              Vive la calma a unos minutos del mar
            </h2>
            <AnimatedButton
              label="Cotizar ahora"
              href={SOLHA_LINKS.routes.cotizador}
              variant="arena"
              withStarburst
            />
          </div>

          <PolaroidVideoCard
            title="Maravíllate"
            subtitle="Aprecia momentos únicos en armonía con la naturaleza"
            videoSrc={SOLHA_VIDEOS.nature.src}
            posterSrc={SOLHA_VIDEOS.nature.poster}
            initialRotate={SOLHA_MOTION.videoCardInitialAngles.center}
            className="w-full"
          />
        </div>

        {/* Tarjeta 3 (Derecha, +7° -> 0°) */}
        <PolaroidVideoCard
          title="Pasea por las playas"
          subtitle="Siente la tranquilidad de las playas yucatecas y disfruta plenamente"
          videoSrc={SOLHA_VIDEOS.beach.src}
          posterSrc={SOLHA_VIDEOS.beach.poster}
          initialRotate={SOLHA_MOTION.videoCardInitialAngles.right}
          className="w-full"
        />
      </div>
    </section>
  );
}
