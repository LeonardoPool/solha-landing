import type { ReactNode } from "react";

interface StickyHeroCurtainProps {
  /** Contenido del Hero que queda fijo (`sticky top-0 z-1`) en Tablet/Desktop */
  hero: ReactNode;
  /** Contenido siguiente (`z-2`) que desliza como cortina sobre el Hero */
  children: ReactNode;
  heroClassName?: string;
  curtainClassName?: string;
  heroHeaderTheme?: "light" | "dark";
  curtainHeaderTheme?: "light" | "dark";
}

/**
 * Efecto Hero sticky + transición tipo cortina de SOLHÁ (resuelto en CSS puro, sin JS).
 * - En Tablet/Desktop (>= 810px): Hero fijado en `sticky top-0` (z-1) cubierto por `On top` (z-2).
 * - En Phone (<= 809.98px): flujo vertical normal sin bloqueo de scroll.
 */
export function StickyHeroCurtain({
  hero,
  children,
  heroClassName = "",
  curtainClassName = "",
  heroHeaderTheme = "light",
  curtainHeaderTheme = "dark",
}: StickyHeroCurtainProps) {
  return (
    <div className="relative w-full">
      <div
        data-header-theme={heroHeaderTheme}
        className={`relative z-[var(--z-sticky-hero)] tablet:sticky tablet:top-0 ${heroClassName}`.trim()}
      >
        {hero}
      </div>
      <div
        data-header-theme={curtainHeaderTheme}
        className={`relative z-[var(--z-content-over)] ${curtainClassName}`.trim()}
      >
        {children}
      </div>
    </div>
  );
}
