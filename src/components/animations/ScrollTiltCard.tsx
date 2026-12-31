"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useSolhaBreakpoint } from "@/hooks/useMediaQuery";

interface ScrollTiltCardProps {
  children: ReactNode;
  /**
   * Ángulo inicial en grados antes de enderezarse con el scroll.
   * Referencia Framer: izquierda -10, centro -5, derecha +7.
   */
  initialRotate: number;
  className?: string;
}

/**
 * Enderezamiento progresivo ligado al scroll para las 3 tarjetas Polaroid de video.
 * - Transiciona de `initialRotate` (-10°, -5°, +7°) hacia 0° conforme la tarjeta entra al viewport.
 * - Desactiva la rotación en `prefers-reduced-motion` y en Phone (<= 809.98px)
 *   para evitar recortes u overflow horizontal en una sola columna.
 */
export function ScrollTiltCard({
  children,
  initialRotate,
  className,
}: ScrollTiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { isPhone } = useSolhaBreakpoint();
  const isDisabled = Boolean(prefersReducedMotion || isPhone);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [initialRotate, 0]);

  return (
    <div ref={ref} className={className}>
      {isDisabled ? (
        children
      ) : (
        <motion.div className="will-change-transform" style={{ rotate }}>
          {children}
        </motion.div>
      )}
    </div>
  );
}
