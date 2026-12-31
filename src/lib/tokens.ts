/**
 * SOLHÁ Residencial — Tokens de Diseño en TypeScript
 * Espejo tipado de los tokens CSS definidos en src/app/globals.css
 * para uso en animaciones Motion, SVG y lógica responsive.
 */

export const SOLHA_COLORS = {
  body: "#F4F4EA",
  arena: "#FCFCF2",
  arenaWarm: "#E3E3CC",
  arenaHover: "#E6E6CC",
  white: "#FFFFFF",
  navy: "#203F56",
  navyCta: "#203F57",
  navyBorder: "#417196",
  sky: "#83BBE6",
  mapRoad: "#52B7FF",
  olive: "#6B6B57",
  navMuted: "#BABA9B",
  neutralDark: "#222222",
  neutralGray: "#7C7C7C",
  inputPlaceholder: "#999999",
  footerBg: "#121212",
  footerMuted: "#707070",
  footerLegal: "#F0F6FF",
  indomoCyan: "#54C0E8",
  indomoBlue: "#007CBA",
  indomoAzure: "#3A8DDE",
} as const;

export const SOLHA_BREAKPOINTS = {
  /** Phone (Mobile) de Framer: <= 809.98px (incluye 768×1024) */
  phoneMax: 809.98,
  /** Tablet de Framer: 810px – 1199.98px */
  tabletMin: 810,
  tabletMax: 1199.98,
  /** Desktop de Framer: >= 1200px */
  desktopMin: 1200,
} as const;

export const SOLHA_MOTION = {
  revealEase: [0.44, 0, 0.15, 1] as const,
  revealDurationSec: 1.138,
  hoverDurationSec: 0.26,
  heroImageParallaxRatio: -0.15,
  videoCardInitialAngles: {
    left: -10,
    center: -5,
    right: 7,
  },
  mapPulseScaleRange: [0, 5] as const,
} as const;

export const SOLHA_Z_INDEX = {
  base: 0,
  stickyHero: 1,
  contentOver: 2,
  fabWhatsapp: 4,
  header: 8,
  grain: 10,
  overlayModal: 11,
} as const;
