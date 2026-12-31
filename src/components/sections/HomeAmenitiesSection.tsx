import { SOLHA_LINKS } from "@/lib/assets";
import { StickySplitColumn } from "@/components/animations";
import {
  AmenityCard,
  AnimatedButton,
  SunHorizonIcon,
  type SolhaAmenityIconName,
} from "@/components/ui";

interface ProximityItem {
  icon: SolhaAmenityIconName;
  eyebrow: string;
  title: string;
}

const PROXIMITY_ITEMS: readonly ProximityItem[] = [
  { icon: "sun", eyebrow: "A 10 mins de", title: "Chabihau" },
  { icon: "sun", eyebrow: "A 10 mins de", title: "Santa Clara" },
  { icon: "sun", eyebrow: "A 30 mins de", title: "Puerto Progreso" },
  { icon: "handbag", eyebrow: "A 50 mins de", title: "Plaza La Isla" },
  { icon: "stool", eyebrow: "A 50 mins de", title: "Museo del Mundo Maya" },
  { icon: "flip-horizontal", eyebrow: "A 2 horas de", title: "Chichen Itza" },
] as const;

/**
 * Sección 6 de `/`: `#features` ("Cerca de todo lo que te importa").
 * - Tablet/Desktop (`>= 810px`): columna izquierda sticky + grid 2×3 derecha.
 * - Phone (`<= 809.98px`): caja intro arriba + el grid se mantiene en 2×3 fiel a Framer.
 */
export function HomeAmenitiesSection() {
  return (
    <section
      id="features"
      data-header-theme="light"
      className="w-full bg-solha-arena px-5 py-10 tablet:px-[30px] tablet:py-[30px]"
    >
      <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 gap-4 tablet:grid-cols-2 tablet:gap-5">
        {/* Columna izquierda sticky */}
        <StickySplitColumn className="w-full">
          <div className="flex min-h-[380px] flex-col items-center justify-center gap-6 rounded-card border border-solha-arena-warm px-6 py-12 text-center tablet:min-h-[640px] tablet:px-10 tablet:py-[100px] desktop:min-h-[780px]">
            <SunHorizonIcon className="h-12 w-12 text-solha-navy" />
            <div className="flex max-w-[542px] flex-col items-center gap-4">
              <h2 className="solha-h2 text-solha-navy">
                Cerca de todo lo que te importa
              </h2>
              <p className="solha-body text-solha-navy">
                La zona norte de Yucatán sigue creciendo hacia la costa,
                impulsando un incremento constante en el valor de la tierra.
              </p>
            </div>
            <AnimatedButton
              label="Cotizar Ahora"
              href={SOLHA_LINKS.routes.cotizador}
              variant="navy"
              withStarburst
            />
          </div>
        </StickySplitColumn>

        {/* Columna derecha: Grid 2×3 de amenidades/cercanías (se mantiene 2 cols incluso en 375/390px) */}
        <div className="grid grid-cols-2 gap-3 tablet:gap-4">
          {PROXIMITY_ITEMS.map((item, idx) => (
            <AmenityCard
              key={item.title}
              icon={item.icon}
              eyebrow={item.eyebrow}
              title={item.title}
              delay={idx * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
