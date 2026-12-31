"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { cancelFrame, frame } from "motion/react";
import { useSolhaBreakpoint } from "@/hooks/useMediaQuery";

interface SmoothScrollContextValue {
  /** Desplaza suavemente hacia un ancla (#mapa, #form) respetando scroll-margin-top */
  scrollToAnchor: (hashOrId: string, options?: { immediate?: boolean }) => void;
  /** Pausa el scroll suave (útil al abrir Lightbox o modales) */
  pause: () => void;
  /** Reanuda el scroll suave */
  resume: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToAnchor: () => {},
  pause: () => {},
  resume: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

interface SmoothScrollProps {
  children: ReactNode;
}

function getTargetScrollMarginTop(el: HTMLElement): number {
  const computed = window.getComputedStyle(el).scrollMarginTop;
  const parsed = Number.parseFloat(computed);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Integración de Lenis con Next.js App Router y el loop `frame.update` de Motion.
 * - Comparte un único requestAnimationFrame con Motion (evita desfase entre scroll y useScroll).
 * - Se desactiva automáticamente cuando `prefers-reduced-motion: reduce` está activo.
 * - Respeta `scroll-margin-top` en navegación por anclas (#mapa = 180px, #form = 96px).
 * - Mantiene el scroll táctil nativo fluido en dispositivos móviles.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();
  const { prefersReducedMotion } = useSolhaBreakpoint();
  const lenisRef = useRef<Lenis | null>(null);

  const scrollToAnchor = useCallback(
    (hashOrId: string, options?: { immediate?: boolean }) => {
      if (typeof window === "undefined") return;
      const id = hashOrId.replace(/^#/, "");
      if (!id) return;

      const target = document.getElementById(id);
      if (!target) return;

      const offset = -getTargetScrollMarginTop(target);
      const immediate = Boolean(options?.immediate || prefersReducedMotion);

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(target, {
          offset,
          immediate,
        });
      } else {
        const top =
          target.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: immediate ? "auto" : "smooth",
        });
      }
    },
    [prefersReducedMotion]
  );

  const pause = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const resume = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  // Montaje y sincronización de Lenis con el scheduler de Motion
  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      smoothWheel: true,
      orientation: "vertical",
      gestureOrientation: "vertical",
      anchors: false,
    });

    lenisRef.current = lenis;

    const update = (data: { timestamp: number }) => {
      lenis.raf(data.timestamp);
    };

    frame.update(update, true);

    return () => {
      cancelFrame(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Gestión de anclas (#mapa, #form) al cambiar de ruta o hash
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleHashNavigation = () => {
      if (window.location.hash) {
        // Espera un frame para asegurar que el DOM de la ruta destino esté pintado
        window.requestAnimationFrame(() => {
          scrollToAnchor(window.location.hash);
        });
      }
    };

    handleHashNavigation();
    window.addEventListener("hashchange", handleHashNavigation);
    return () => window.removeEventListener("hashchange", handleHashNavigation);
  }, [pathname, scrollToAnchor]);

  const contextValue = useMemo<SmoothScrollContextValue>(
    () => ({
      scrollToAnchor,
      pause,
      resume,
    }),
    [scrollToAnchor, pause, resume]
  );

  return (
    <SmoothScrollContext.Provider value={contextValue}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
