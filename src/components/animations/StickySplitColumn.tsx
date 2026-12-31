import type { ReactNode } from "react";

interface StickySplitColumnProps {
  children: ReactNode;
  className?: string;
}

/**
 * Columna izquierda sticky para la sección de amenidades (`#features`).
 * Resuelto en CSS puro (sin JS): sticky en Tablet/Desktop (>= 810px) y flujo normal en Phone (<= 809.98px).
 */
export function StickySplitColumn({
  children,
  className = "",
}: StickySplitColumnProps) {
  return (
    <div
      className={`relative z-[var(--z-sticky-hero)] tablet:sticky tablet:top-0 tablet:self-start ${className}`.trim()}
    >
      {children}
    </div>
  );
}
