# Control de Progreso — Reconstrucción SOLHÁ en Next.js

## Estado Actual
- **Etapa actual:** **ETAPA 3 — SISTEMA DE ANIMACIONES (COMPLETADA Y VALIDADA)**
- **Siguiente etapa:** **ETAPA 4 — ARQUITECTURA Y COMPONENTES**
- **Fecha de última actualización:** 2026-12-30
- **Rama Git:** `main`

---

## Decisiones Funcionales y Editoriales Definitivas (Aprobadas)
1. **Cotizador (`/cotizador`):** Interfaz visual estática fiel al original, sin iframe de Beskar Studio y sin lógica comercial; preparada para futura integración con **IRIS** (`src/types/integrations.ts`).
2. **Formulario de Contacto (`/contacto`):** Reproducción visual fiel sin envío funcional activo, sin solicitudes externas ni credenciales; preparada para futura integración con **Resend** (incluyendo correo de confirmación).
3. **Correcciones editoriales aprobadas:** `Términos y condiciones`, `Benito Juárez`, todos los CTA «Cotizar ahora» → `/cotizador`, `ventas@indomo.com` en footer (discrepancia con `venta@indomo.com` en `/contacto` documentada).

---

## Tareas Completadas

### Etapa 1 — Auditoría Técnica y Visual (Aprobada — Commit `b0c457c`)
- [x] Inspección del entorno, respaldo intacto de `reference/solh-nextjs.zip` y auditoría en vivo de las 6 URLs de Framer en Chrome.
- [x] Auditoría interactiva y responsive en `1440×900`, `1366×768`, `1024×768`, `768×1024`, `390×844` y `360×800`, más 35 capturas en `docs/screenshots/`.
- [x] Generación de `docs/auditoria-solha.md`, `docs/inventario-recursos.md` y `docs/progreso.md`.

### Etapa 2 — Sistema Visual (Aprobada — Commit `18711f9`)
- [x] Migración limpia a `src/app/` y actualización de `@/*` → `./src/*` en `tsconfig.json`.
- [x] Implementación de tokens globales y mapeo Tailwind CSS 4 (`--breakpoint-tablet: 810px`, `--breakpoint-desktop: 1200px`) en `src/app/globals.css`.
- [x] Configuración de fuentes oficiales **Poppins** e **Inter** vía `next/font/google`, `lang="es-MX"`, favicon (`src/app/icon.png`) y localización de las 18 imágenes originales en `public/images/`.
- [x] Creación de `docs/design-system.md`, `src/lib/tokens.ts`, `src/lib/assets.ts` y `src/types/integrations.ts`.

### Etapa 3 — Sistema de Animaciones (Completada y Validada)
- [x] Instalación de `lenis` (`^1.3.32`) sincronizado con el scheduler `frame.update` de `motion/react` (`autoRaf: false`) para compartir un único `requestAnimationFrame` sin conflicto con `useScroll`.
- [x] Implementación de hooks reutilizables en `src/hooks/`:
  - `useMediaQuery` y `useSolhaBreakpoint` (SSR-safe con `useSyncExternalStore`, breakpoints `809.98px` / `1200px` y `prefers-reduced-motion`).
  - `useHeaderTheme` (detección de contraste `"light" | "dark"` bajo `y = 44px` sobre secciones `[data-header-theme]`, compatible con Hero sticky y secciones anidadas).
- [x] Implementación de primitivos de animación reutilizables en `src/components/animations/`:
  - `SmoothScroll` + `useSmoothScroll` (`scrollToAnchor` respetando `scroll-margin-top`, `pause`/`resume` para modales) y `MotionProvider` (`<MotionConfig reducedMotion="user">`).
  - `StickyHeroCurtain` (CSS puro `sticky top-0` + cortina `z-2` en `>= 810px`).
  - `Parallax` (`useScroll` + `useTransform`, `-15%` por defecto, desactivado en móvil y reduced motion).
  - `ScrollIndicator` (cápsula `40×60px` CSS pura, oculta en `<= 809.98px`).
  - `CountUp` (`useInView` `once: true` + `animate()` sobre `ref` sin re-renders por frame).
  - `ScrollTiltCard` (enderezamiento ligado al scroll `-10°`, `-5°`, `+7°` → `0°`).
  - `MapRoadReveal` (composición ilustrada 4 capas de `#mapa` con `mask-image` y expansión `scale(0 → 5)` de `#52B7FF` sobre Dzidzantún).
  - `Reveal` (fiel a `.rv-1`: `opacity: 0, scale: 0.8, y: 98` → `1/1/0`, `1138ms`, `[0.44, 0, 0.15, 1]`).
  - `StickySplitColumn` (columna sticky CSS pura para `#features` en `>= 810px`).
  - `RollingTextButton` (roll-up vertical CSS de `32px`, variantes `navy`/`arena`, ícono starburst opcional, estados `hover`/`focus-visible`/`active`).
  - `FooterCurtain` (efecto cortina `.rv-7` ligado al scroll, desactivado en Phone y reduced motion).
- [x] Integración de `MotionProvider` en `src/app/layout.tsx` y reglas CSS de compatibilidad Lenis, `.solha-rolling-btn`, `.solha-scroll-dot` y `prefers-reduced-motion` en `src/app/globals.css`.
- [x] Documentación completa en `docs/animaciones.md`.
- [x] Validación QA de Etapa 3:
  - `npx tsc --noEmit` → **EXIT 0** (0 errores).
  - `npm run lint` → **EXIT 0** (0 errores, 0 warnings).
  - `npm run build` → **EXIT 0** (compilado en 2.1s con Turbopack, TypeScript 2.6s, prerender estático en 382ms).

---

## Tareas Pendientes
- [ ] **Etapa 4 — Arquitectura y Componentes:** `docs/arquitectura.md`, layout compartido (`Header` con 4 variantes, `MobileMenu`, `Footer` con 3 variantes, `FloatingWhatsApp`, `GrainOverlay`) e iconografía SVG exacta.
- [ ] **Etapa 5 — Reconstrucción de Páginas:** `/`, `/#mapa`, `/cotizador` (vista estática preparada para IRIS), `/galeria`, `/inversion` (+ redirect `/inversión`), `/contacto` (formulario visual preparado para Resend) y `docs/funcionalidades.md`.
- [ ] **Etapa 6 — Optimización:** Rendimiento, `next/image`, SEO (`metadata`, OG, `sitemap.ts`, `robots.ts`), accesibilidad.
- [ ] **Etapa 7 — QA y Comparación Visual:** Comparación lado a lado en las 5 resoluciones, validación `tsc`/`lint`/`build` y `docs/qa-report.md`.

---

## Archivos Creados / Modificados en Etapa 3
- **Creados:**
  - `docs/animaciones.md`
  - `src/hooks/useMediaQuery.ts`, `src/hooks/useHeaderTheme.ts`, `src/hooks/index.ts`
  - `src/components/animations/SmoothScroll.tsx`
  - `src/components/animations/MotionProvider.tsx`
  - `src/components/animations/Reveal.tsx`
  - `src/components/animations/Parallax.tsx`
  - `src/components/animations/StickyHeroCurtain.tsx`
  - `src/components/animations/CountUp.tsx`
  - `src/components/animations/ScrollTiltCard.tsx`
  - `src/components/animations/MapRoadReveal.tsx`
  - `src/components/animations/StickySplitColumn.tsx`
  - `src/components/animations/RollingTextButton.tsx`
  - `src/components/animations/ScrollIndicator.tsx`
  - `src/components/animations/FooterCurtain.tsx`
  - `src/components/animations/index.ts`
- **Modificados:**
  - `package.json`, `package-lock.json` (agregado `lenis@^1.3.32`)
  - `src/app/globals.css` (compatibilidad Lenis + CSS puro para `RollingTextButton`, `ScrollIndicator` y `prefers-reduced-motion`)
  - `src/app/layout.tsx` (envuelto en `<MotionProvider>`)
  - `docs/progreso.md`

---

## Decisiones Técnicas y Limitaciones Detectadas (Etapa 3)
- Se descartó `ScrollProgress` visual porque no existe en el sitio original de Framer (fidelidad estricta).
- `FooterCurtain` usa `initialOffsetY = -140px` dentro de `overflow-clip` en lugar del `-300px` estático del ZIP para reproducir la transición cortina sin ocultar ni desplazar el contenido interactivo al final del scroll; se ajustará al píxel durante la Etapa 7 de QA visual lado a lado si hace falta.
- Los efectos visuales de cada primitivo se validarán en navegador interactivamente una vez ensambladas las secciones en las Etapas 4, 5 y 7.

---

## Siguiente Actividad
Iniciar la **Etapa 4 — Arquitectura y Componentes** cuando se indique continuar (`docs/arquitectura.md`, Header/Footer/Overlays e iconografía SVG exacta).
