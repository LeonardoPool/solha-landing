"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SOLHA_MOTION } from "@/lib/tokens";

export type RevealPreset = "amenity" | "fadeUp" | "fade";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /**
   * "amenity": reproduce exactamente `.rv-1` de Framer
   *   (opacity 0 -> 1, scale 0.8 -> 1, translateY 98px -> 0, 1138ms, cubic-bezier(0.44, 0, 0.15, 1))
   * "fadeUp": entrada suave editorial (opacity 0 -> 1, translateY 32px -> 0)
   * "fade": aparición por opacidad sin traslación
   */
  preset?: RevealPreset;
  delay?: number;
  once?: boolean;
}

const PRESET_INITIAL: Record<
  RevealPreset,
  { opacity: number; y?: number; scale?: number }
> = {
  amenity: { opacity: 0, y: 98, scale: 0.8 },
  fadeUp: { opacity: 0, y: 32 },
  fade: { opacity: 0 },
};

const PRESET_VISIBLE: Record<
  RevealPreset,
  { opacity: number; y?: number; scale?: number }
> = {
  amenity: { opacity: 1, y: 0, scale: 1 },
  fadeUp: { opacity: 1, y: 0 },
  fade: { opacity: 1 },
};

/**
 * Componente reutilizable de entrada al entrar en viewport.
 * - Solo anima propiedades compuestas en GPU (`transform` y `opacity`).
 * - Dispara una sola vez por defecto (`once: true`) con margen inferior del -8% (fiel a Framer).
 * - Respeta `prefers-reduced-motion` mostrando el estado final sin movimiento.
 */
export function Reveal({
  children,
  className,
  preset = "amenity",
  delay = 0,
  once = true,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={PRESET_INITIAL[preset]}
      whileInView={PRESET_VISIBLE[preset]}
      viewport={{ once, margin: "0px 0px -8% 0px" }}
      transition={{
        duration:
          preset === "amenity" ? SOLHA_MOTION.revealDurationSec : 0.72,
        delay,
        ease: [...SOLHA_MOTION.revealEase],
      }}
    >
      {children}
    </motion.div>
  );
}
