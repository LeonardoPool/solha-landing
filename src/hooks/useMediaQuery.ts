"use client";

import { useCallback, useSyncExternalStore } from "react";
import { SOLHA_BREAKPOINTS } from "@/lib/tokens";

/**
 * Suscripción SSR-safe a cualquier CSS media query mediante useSyncExternalStore.
 * Evita desajustes de hidratación y llamadas síncronas a setState en useEffect.
 */
export function useMediaQuery(query: string, serverDefault = false): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined") return () => {};
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    [query]
  );

  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined") return serverDefault;
    return window.matchMedia(query).matches;
  }, [query, serverDefault]);

  const getServerSnapshot = useCallback(() => serverDefault, [serverDefault]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Breakpoints exactos de Framer para SOLHÁ:
 * - isPhone:   <= 809.98px (incluye 768×1024, 390×844, 360×800)
 * - isTablet:  810px – 1199.98px
 * - isDesktop: >= 1200px
 */
export function useSolhaBreakpoint() {
  const isPhone = useMediaQuery(
    `(max-width: ${SOLHA_BREAKPOINTS.phoneMax}px)`,
    false
  );
  const isDesktop = useMediaQuery(
    `(min-width: ${SOLHA_BREAKPOINTS.desktopMin}px)`,
    true
  );
  const isTablet = !isPhone && !isDesktop;

  return {
    isPhone,
    isTablet,
    isDesktop,
    prefersReducedMotion: useMediaQuery(
      "(prefers-reduced-motion: reduce)",
      false
    ),
  };
}
