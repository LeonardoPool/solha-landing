"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SOLHA_MOTION } from "@/lib/tokens";
import { useSolhaBreakpoint } from "@/hooks/useMediaQuery";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /**
   * Desplazamiento máximo en porcentaje de la altura del contenedor.
   * Por defecto -15 (reproduce el -15% de scrollY observado en el Hero de Framer).
   */
  distancePercent?: number;
  /** Desactiva el parallax en breakpoint Phone (<= 809.98px) para fluidez móvil */
  disableOnPhone?: boolean;
}

/**
 * Contenedor de parallax vertical ligado al scroll mediante `useScroll` + `useTransform`.
 * Usa exclusivamente `transform: translateY(...)` en GPU sin provocar reflows.
 */
export function Parallax({
  children,
  className,
  distancePercent = SOLHA_MOTION.heroImageParallaxRatio * 100,
  disableOnPhone = true,
}: ParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { isPhone } = useSolhaBreakpoint();
  const isDisabled = Boolean(prefersReducedMotion || (disableOnPhone && isPhone));

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `${distancePercent}%`]
  );

  return (
    <div ref={containerRef} className={className}>
      {isDisabled ? (
        <div className="h-full w-full">{children}</div>
      ) : (
        <motion.div
          className="h-full w-full will-change-transform"
          style={{ y }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
