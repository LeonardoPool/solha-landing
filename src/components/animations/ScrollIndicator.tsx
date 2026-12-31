interface ScrollIndicatorProps {
  /** "navy" sobre fondo arena (Home), "arena" sobre fondo azul marino (Inversión) */
  variant?: "navy" | "arena";
  /** Ancla opcional a la que desplazar al hacer clic */
  href?: string;
  className?: string;
}

/**
 * Indicador animado de scroll del Hero (`40×60px`, cápsula `50px`).
 * - Animación CSS pura (`@keyframes solha-scroll-dot`), cero overhead de JS.
 * - Oculto en Phone (`<= 809.98px`) igual que en Framer.
 * - Se pausa automáticamente bajo `prefers-reduced-motion: reduce`.
 */
export function ScrollIndicator({
  variant = "navy",
  href = "#ontop",
  className = "",
}: ScrollIndicatorProps) {
  const borderClass =
    variant === "navy" ? "border-solha-navy" : "border-solha-arena";
  const dotClass = variant === "navy" ? "bg-solha-navy" : "bg-solha-arena";

  return (
    <a
      href={href}
      aria-label="Desplazar hacia abajo"
      className={`hidden tablet:inline-flex h-[60px] w-[40px] items-start justify-center rounded-scroll-pill border ${borderClass} pt-3 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className={`solha-scroll-dot block h-2 w-2 rounded-full ${dotClass}`}
      />
    </a>
  );
}
