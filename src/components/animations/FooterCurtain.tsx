"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useSolhaBreakpoint } from "@/hooks/useMediaQuery";

interface FooterCurtainProps {
  children: ReactNode;
  className?: string;
  /** Desplazamiento vertical inicial en px (negativo = aparece revelado desde arriba) */
  initialOffsetY?: number;
}

/**
 * Efecto de aparición tipo cortina para el Footer (reproduce `.rv-7` de Framer).
 * - Usa `useScroll` + `useTransform` sobre `transform: translateY` dentro de `overflow-x: clip`
 *   para no generar saltos de layout ni recortar enlaces interactivos al llegar al final.
 * - Desactivado en Phone (`<= 809.98px`) y bajo `prefers-reduced-motion: reduce`.
 */
export function FooterCurtain({
  children,
  className = "",
  initialOffsetY = -140,
}: FooterCurtainProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { isPhone } = useSolhaBreakpoint();
  const isDisabled = Boolean(prefersReducedMotion || isPhone);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [initialOffsetY, 0]);

  return (
    <div ref={ref} className={`relative overflow-clip ${className}`.trim()}>
      {isDisabled ? (
        children
      ) : (
        <motion.div className="will-change-transform" style={{ y }}>
          {children}
        </motion.div>
      )}
    </div>
  );
}
