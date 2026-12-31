import { MapRoadReveal } from "@/components/animations";

/**
 * Sección `#mapa` de la página principal (`scroll-margin-top: 180px`).
 * Envuelve la composición ilustrada de 4 capas (`MapRoadReveal`) sobre fondo azul marino.
 */
export function YucatanMapSection() {
  return (
    <section
      id="mapa"
      data-header-theme="dark"
      className="flex w-full flex-col items-center bg-solha-navy px-5 pt-10 pb-24 tablet:px-[50px] tablet:pt-[50px] tablet:pb-[180px]"
    >
      <MapRoadReveal />
    </section>
  );
}
