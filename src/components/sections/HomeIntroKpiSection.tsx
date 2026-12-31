import { KpiCard } from "@/components/ui";

const HOME_KPIS = [
  { label: "Lotes desde", from: 0, to: 350, unit: "m²" },
  { label: "Precios desde", from: 328, to: 550, prefix: "$", unit: "m²" },
  { label: "Enganches desde", from: 0, to: 10, suffix: "%" },
  {
    label: "Mensualidad desde",
    from: 2425,
    to: 2500,
    prefix: "$",
    unit: "MXN",
    useGrouping: true,
  },
] as const;

/**
 * Sección 2 de `/`: Introducción editorial + 4 contadores KPI animados.
 * Breakpoints fieles a Framer:
 * - Phone (<= 809.98px) y Tablet (810–1199.98px): grid 2×2.
 * - Desktop (>= 1200px): fila de 4 columnas.
 */
export function HomeIntroKpiSection() {
  return (
    <section
      id="ontop"
      data-header-theme="dark"
      className="flex w-full flex-col items-center bg-solha-navy px-5 pt-[110px] pb-16 tablet:px-[30px] tablet:pt-[150px] tablet:pb-[100px]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-7">
        <div className="flex max-w-[828px] flex-col items-center gap-5 text-center">
          <h2 className="solha-h1 text-solha-arena">
            Un refugio inspirado en la serenidad del entorno.
          </h2>
          <p className="solha-body text-solha-sky">
            Solhá nace en Dzidzantún, un lugar donde cada amanecer invita a
            reconectar con lo esencial. Aquí el viento, la arena y el sonido del
            mar se convierten en la banda sonora de una vida más plena.
          </p>
          <p className="solha-body text-solha-sky">
            Un espacio pensado para quienes buscan invertir en tranquilidad,
            naturaleza y crecimiento.
          </p>
        </div>

        <div className="mt-2 grid w-full max-w-[1380px] grid-cols-2 gap-[10px] p-0 tablet:p-[30px] desktop:grid-cols-4">
          {HOME_KPIS.map((kpi) => (
            <KpiCard key={kpi.label} {...kpi} />
          ))}
        </div>
      </div>
    </section>
  );
}
