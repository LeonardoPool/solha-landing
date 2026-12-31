import Image from "next/image";
import { SOLHA_IMAGES } from "@/lib/assets";
import type { CotizadorContainerProps } from "@/types/integrations";

/**
 * Vista previa visual estática de `/cotizador` preparada para futura integración con IRIS.
 *
 * Decisiones funcionales definitivas (Etapa 2):
 * - Reproduce visualmente la distribución, dimensiones (`min-h-[800px]` en desktop)
 *   y comportamiento responsive del cotizador de referencia en Framer.
 * - NO integra el `<iframe>` de Beskar Studio.
 * - NO ejecuta cálculos comerciales ni peticiones externas.
 * - Acepta `mode="iris"` y `irisAdapterSlot` para sustituir el contenido sin alterar la página.
 */
export function CotizadorPreview({
  mode = "static-preview",
  irisAdapterSlot,
}: CotizadorContainerProps) {
  if (mode === "iris" && irisAdapterSlot) {
    return (
      <div
        id="cotizador"
        data-cotizador-mode="iris"
        className="mx-auto w-full max-w-[1380px]"
      >
        {irisAdapterSlot}
      </div>
    );
  }

  return (
    <div
      id="cotizador"
      data-cotizador-mode="static-preview"
      className="mx-auto w-full max-w-[1380px] overflow-hidden rounded-card bg-solha-white"
    >
      <div className="grid min-h-[420px] grid-cols-1 tablet:min-h-[680px] desktop:min-h-[800px] desktop:grid-cols-[20%_80%]">
        {/* Panel lateral izquierdo (visible en Desktop, colapsa en Tablet/Phone igual que en referencia) */}
        <aside
          aria-label="Panel lateral del cotizador"
          className="hidden border-r border-black/5 bg-[#F7F7F5] desktop:flex desktop:flex-col desktop:justify-between desktop:p-6"
        >
          <div className="space-y-4">
            <div className="h-3 w-24 rounded bg-black/5" />
            <div className="space-y-2">
              <div className="h-2.5 w-full rounded bg-black/5" />
              <div className="h-2.5 w-4/5 rounded bg-black/5" />
            </div>
          </div>
          <p className="font-sans text-[12px] leading-[16.8px] text-solha-neutral-gray">
            Vista visual estática preparada para integración con IRIS.
          </p>
        </aside>

        {/* Lienzo principal del Masterplan */}
        <div className="relative flex w-full items-center justify-center bg-solha-white p-0 desktop:py-10">
          <div className="relative aspect-[1200/792] w-full overflow-hidden">
            <Image
              src={SOLHA_IMAGES.cotizador.masterplanReference.src}
              alt={SOLHA_IMAGES.cotizador.masterplanReference.alt}
              fill
              sizes="(max-width: 1199px) 100vw, 1104px"
              className="object-cover object-center select-none"
              priority
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-black/15"
            />
            <div className="pointer-events-none absolute inset-x-0 top-[24%] flex justify-center px-4 text-center">
              <p className="font-display text-[18px] leading-[24px] font-bold text-solha-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] tablet:text-[26px] tablet:leading-[32px]">
                Selecciona una zona para cotizar
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
