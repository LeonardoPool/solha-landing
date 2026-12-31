"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { SmoothScroll } from "./SmoothScroll";

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Proveedor global de animaciones y scroll suave para SOLHÁ.
 * Configura `reducedMotion="user"` para todos los primitivos Motion y monta Lenis.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>{children}</SmoothScroll>
    </MotionConfig>
  );
}
