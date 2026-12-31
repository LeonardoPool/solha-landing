"use client";

import { useEffect, useRef, useState } from "react";

export type HeaderTheme = "light" | "dark";

interface UseHeaderThemeOptions {
  /** Tema inicial antes de evaluar secciones (ej. "dark" en /inversion, "light" en /) */
  defaultTheme?: HeaderTheme;
  /** Coordenada Y (px desde top del viewport) donde se evalúa el contraste del Header */
  probeY?: number;
  /** Habilita/deshabilita detección por scroll (ej. false si una página tiene tema fijo) */
  enabled?: boolean;
}

/**
 * Detecta la variante visual del Header ("light" = logo azul marino,
 * "dark" = logo arena/blanco "Sepia") evaluando las secciones marcadas con
 * `data-header-theme="light" | "dark"` bajo la franja superior del viewport.
 *
 * Al recorrer los nodos en orden de DOM y conservar la última coincidencia,
 * resuelve correctamente secciones superpuestas como el Hero sticky (z-1)
 * cubierto por `On top` (z-2) y secciones claras anidadas (#features).
 */
export function useHeaderTheme({
  defaultTheme = "light",
  probeY = 44,
  enabled = true,
}: UseHeaderThemeOptions = {}): HeaderTheme {
  const [theme, setTheme] = useState<HeaderTheme>(defaultTheme);
  const currentThemeRef = useRef<HeaderTheme>(defaultTheme);

  useEffect(() => {
    currentThemeRef.current = defaultTheme;
  }, [defaultTheme]);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const sections = document.querySelectorAll<HTMLElement>(
        "[data-header-theme]"
      );
      let resolved: HeaderTheme = defaultTheme;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const attr = section.dataset.headerTheme;
          if (attr === "light" || attr === "dark") {
            resolved = attr;
          }
        }
      });

      if (resolved !== currentThemeRef.current) {
        currentThemeRef.current = resolved;
        setTheme(resolved);
      }
    };

    const scheduleEvaluate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    scheduleEvaluate();
    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
    };
  }, [defaultTheme, probeY, enabled]);

  return enabled ? theme : defaultTheme;
}
