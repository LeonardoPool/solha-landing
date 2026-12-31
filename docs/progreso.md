# Control de Progreso — Reconstrucción SOLHÁ en Next.js

## Estado Actual
- **Etapa actual:** **ETAPA 4 — ARQUITECTURA Y COMPONENTES (COMPLETADA Y VALIDADA)**
- **Siguiente etapa:** **ETAPA 5 — RECONSTRUCCIÓN DE LAS PÁGINAS**
- **Fecha de última actualización:** 2026-12-30
- **Rama Git:** `main`

---

## Decisiones Funcionales y Editoriales Definitivas (Aprobadas)
1. **Cotizador (`/cotizador`):** Interfaz visual estática fiel al original, sin iframe de Beskar Studio y sin lógica comercial; preparada para futura integración con **IRIS** (`CotizadorPreview` + `CotizadorContainerProps`).
2. **Formulario de Contacto (`/contacto`):** Reproducción visual fiel sin envío funcional activo, sin solicitudes externas ni credenciales; preparada para futura integración con **Resend** + correo de confirmación (`ContactFormUI` + `ContactEmailServiceContract`).
3. **Correcciones editoriales aprobadas:** `Términos y condiciones`, `Benito Juárez`, todos los CTA «Cotizar ahora» → `/cotizador`, `ventas@indomo.com` en footer (discrepancia con `venta@indomo.com` en `/contacto` documentada).

---

## Tareas Completadas

### Etapa 1 — Auditoría Técnica y Visual (Aprobada — Commit `b0c457c`)
- [x] Inspección del entorno, respaldo intacto de `reference/solh-nextjs.zip` y auditoría en vivo de las 6 URLs de Framer en Chrome.
- [x] Auditoría interactiva y responsive en 6 resoluciones y 35 capturas de referencia en `docs/screenshots/`.
- [x] Documentación: `docs/auditoria-solha.md`, `docs/inventario-recursos.md` y `docs/progreso.md`.

### Etapa 2 — Sistema Visual (Aprobada — Commit `18711f9`)
- [x] Migración a `src/app/`, tokens CSS + Tailwind CSS 4 (`--breakpoint-tablet: 810px`, `--breakpoint-desktop: 1200px`), fuentes `Poppins` e `Inter` vía `next/font/google`.
- [x] Localización de las 18 imágenes originales en `public/images/`, `src/lib/tokens.ts`, `src/lib/assets.ts`, `src/types/integrations.ts` y `docs/design-system.md`.

### Etapa 3 — Sistema de Animaciones (Aprobada — Commit `e9e269e`)
- [x] `lenis@^1.3.32` sincronizado con `frame.update` de Motion (`MotionProvider` + `SmoothScroll`).
- [x] Hooks (`useMediaQuery`, `useSolhaBreakpoint`, `useHeaderTheme`) y primitivos reutilizables (`StickyHeroCurtain`, `Parallax`, `ScrollIndicator`, `CountUp`, `ScrollTiltCard`, `MapRoadReveal`, `Reveal`, `StickySplitColumn`, `RollingTextButton`, `FooterCurtain`).
- [x] Documentación completa en `docs/animaciones.md`.

### Etapa 4 — Arquitectura y Componentes (Completada y Validada)
- [x] Extracción vectorial exacta (sin sustitutos genéricos) de `SolhaLogo` (`145×53`), `IndomoLogo` (`189×42`), `StarburstIcon` (`16×22`) y biblioteca completa de íconos Phosphor + sociales en `src/components/ui/`.
- [x] Implementación de componentes UI reutilizables (`src/components/ui/`): `SolhaLogo`, `IndomoLogo`, `Icons`, `AnimatedButton`, `KpiCard`, `PolaroidVideoCard`, `AmenityCard`.
- [x] Implementación de componentes de layout compartido (`src/components/layout/`): `GrainOverlay` (montado globalmente en `src/app/layout.tsx`), `FloatingWhatsApp`, `NavLink`, `MobileMenu`, `Header` (4 variantes exactas: `Desktop`, `Desktop Sepia`, `Phone`, `Phone Sepia`), `CtaBanner` (`sunset`/`inversion`), `Footer` (`sunset`/`inversion`/`minimal`).
- [x] Implementación de módulos específicos (`src/components/sections/`): `HomeHero`, `YucatanMapSection`, `GalleryLightbox`, `CotizadorPreview` (estático preparado para IRIS), `ContactFormUI` (visual preparado para Resend).
- [x] Configuración central de navegación en `src/lib/navigation.ts`.
- [x] Documentación completa en `docs/arquitectura.md` (estructura, responsabilidades, jerarquía Mermaid, estrategia Server/Client, configuración por página y contratos IRIS/Resend).
- [x] Validación QA de Etapa 4:
  - `npx tsc --noEmit` → **EXIT 0** (0 errores).
  - `npm run lint` → **EXIT 0** (0 errores, 0 warnings).
  - `npm run build` → **EXIT 0** (compilado en 1.52s con Turbopack, TypeScript 3.0s, prerender estático en 251ms).

---

## Tareas Pendientes
- [ ] **Etapa 5 — Reconstrucción de las Páginas:** Ensamblar `/`, `/#mapa`, `/cotizador`, `/galeria`, `/inversion` (+ redirect `/inversión`), `/contacto` y documentar `docs/funcionalidades.md`.
- [ ] **Etapa 6 — Optimización:** Rendimiento, imágenes/videos, SEO (`metadata` por página, OG, canonical, `sitemap.ts`, `robots.ts`) y accesibilidad.
- [ ] **Etapa 7 — QA y Comparación Visual:** Comparación lado a lado Framer vs. Next.js en las 5 resoluciones (`1440`, `1366`, `768`, `390`, `360`), validaciones técnicas y `docs/qa-report.md`.

---

## Archivos Creados / Modificados en Etapa 4
- **Creados:**
  - `docs/arquitectura.md`
  - `src/lib/navigation.ts`
  - `src/components/ui/`: `SolhaLogo.tsx`, `IndomoLogo.tsx`, `Icons.tsx`, `AnimatedButton.tsx`, `KpiCard.tsx`, `PolaroidVideoCard.tsx`, `AmenityCard.tsx`, `index.ts`
  - `src/components/layout/`: `GrainOverlay.tsx`, `FloatingWhatsApp.tsx`, `NavLink.tsx`, `MobileMenu.tsx`, `Header.tsx`, `CtaBanner.tsx`, `Footer.tsx`, `index.ts`
  - `src/components/sections/`: `HomeHero.tsx`, `YucatanMapSection.tsx`, `GalleryLightbox.tsx`, `CotizadorPreview.tsx`, `ContactFormUI.tsx`, `index.ts`
- **Modificados:**
  - `src/app/layout.tsx` (agregado `<GrainOverlay />` global)
  - `docs/progreso.md`

---

## Siguiente Actividad
Iniciar la **Etapa 5 — Reconstrucción de las Páginas** (`/`, `/#mapa`, `/cotizador`, `/galeria`, `/inversion`, `/contacto` y `docs/funcionalidades.md`) cuando se indique continuar.
