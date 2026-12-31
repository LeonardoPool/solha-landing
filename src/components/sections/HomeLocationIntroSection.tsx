import { SOLHA_LINKS } from "@/lib/assets";
import { AnimatedButton } from "@/components/ui";

/**
 * Sección 4 de `/`: Encabezado de ubicación inmediatamente encima de `#mapa`.
 */
export function HomeLocationIntroSection() {
  return (
    <section
      data-header-theme="dark"
      className="flex w-full flex-col items-center bg-solha-navy px-5 pt-5 pb-4 text-center tablet:px-[30px]"
    >
      <div className="mx-auto flex w-full max-w-[778px] flex-col items-center gap-5">
        <h2 className="solha-h1 text-solha-arena">
          El mejor lugar para invertir en Yucatán
        </h2>
        <p className="solha-body text-solha-sky">
          A solo minutos de las playas más hermosas de Yucatán y con acceso
          directo desde Mérida. Dzidzantún se consolida como una de las joyas
          emergentes de la costa yucateca, un punto estratégico para invertir
          con visión y disfrutar la calma del entorno natural.
        </p>
        <div className="mt-2">
          <AnimatedButton
            label="Ver en Google Maps"
            href={SOLHA_LINKS.external.googleMapsDevelopment}
            external
            variant="arena"
            withStarburst
          />
        </div>
      </div>
    </section>
  );
}
