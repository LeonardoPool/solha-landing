"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { SOLHA_MOTION } from "@/lib/tokens";

interface CountUpProps {
  /** Valor inicial del conteo (referencia Framer: 0, 328, 0, 2425) */
  from?: number;
  /** Valor final real (referencia Framer: 350, 550, 10, 2500) */
  to: number;
  /** Prefijo opcional, ej. "$" */
  prefix?: string;
  /** Sufijo opcional, ej. "%" */
  suffix?: string;
  /** Separador de miles (ej. 2,500) */
  useGrouping?: boolean;
  /** Duración de la animación en segundos */
  duration?: number;
  className?: string;
}

function formatNumber(
  value: number,
  prefix: string,
  suffix: string,
  useGrouping: boolean
): string {
  const rounded = Math.round(value);
  const formatted = useGrouping
    ? rounded.toLocaleString("en-US")
    : String(rounded);
  return `${prefix}${formatted}${suffix}`;
}

/**
 * Contador numérico de KPIs disparado una sola vez al entrar en viewport.
 * - Actualiza el DOM directamente vía ref sin provocar re-renders por frame.
 * - No se reinicia al salir y volver a entrar en el viewport (`once: true`).
 * - Muestra el valor final inmediatamente cuando `prefers-reduced-motion` está activo.
 */
export function CountUp({
  from = 0,
  to,
  prefix = "",
  suffix = "",
  useGrouping = false,
  duration = 1.4,
  className,
}: CountUpProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(spanRef, { once: true, amount: 0.3 });

  const finalText = formatNumber(to, prefix, suffix, useGrouping);
  const initialText = prefersReducedMotion
    ? finalText
    : formatNumber(from, prefix, suffix, useGrouping);

  useEffect(() => {
    const node = spanRef.current;
    if (!node) return;

    if (prefersReducedMotion) {
      node.textContent = finalText;
      hasAnimatedRef.current = true;
      return;
    }

    if (!isInView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const controls = animate(from, to, {
      duration,
      ease: [...SOLHA_MOTION.revealEase],
      onUpdate(latest) {
        if (spanRef.current) {
          spanRef.current.textContent = formatNumber(
            latest,
            prefix,
            suffix,
            useGrouping
          );
        }
      },
      onComplete() {
        if (spanRef.current) {
          spanRef.current.textContent = finalText;
        }
      },
    });

    return () => controls.stop();
  }, [
    isInView,
    prefersReducedMotion,
    from,
    to,
    prefix,
    suffix,
    useGrouping,
    duration,
    finalText,
  ]);

  return (
    <span
      ref={spanRef}
      aria-label={finalText}
      className={`tabular-nums ${className ?? ""}`.trim()}
    >
      {initialText}
    </span>
  );
}
