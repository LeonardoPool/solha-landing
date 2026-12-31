import { CountUp } from "@/components/animations";

export interface KpiCardProps {
  label: string;
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  unit?: string;
  useGrouping?: boolean;
  className?: string;
}

/**
 * Tarjeta KPI sobre fondo azul marino (`#203F56`) con borde hairline `#417196`.
 * Reutiliza `CountUp` de la Etapa 3 (disparo único al entrar en viewport).
 */
export function KpiCard({
  label,
  from = 0,
  to,
  prefix,
  suffix,
  unit,
  useGrouping = false,
  className = "",
}: KpiCardProps) {
  return (
    <div
      className={`flex flex-col justify-center gap-2 rounded-card border border-solha-navy-border p-3 desktop:p-[25px] ${className}`.trim()}
    >
      <p className="solha-body text-solha-sky">{label}</p>
      <div className="flex flex-wrap items-baseline gap-2 text-solha-white">
        <CountUp
          from={from}
          to={to}
          prefix={prefix}
          suffix={suffix}
          useGrouping={useGrouping}
          className="solha-kpi-number"
        />
        {unit ? <span className="solha-kpi-unit">{unit}</span> : null}
      </div>
    </div>
  );
}
