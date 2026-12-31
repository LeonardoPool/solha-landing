# Control de Progreso — Reconstrucción SOLHÁ en Next.js

## Estado Actual
- **Estado general:** **PROYECTO COMPLETADO (ETAPAS 1 A 7 FINALIZADAS — LISTO PARA VALIDACIÓN VISUAL DEL PROPIETARIO CON `npm run dev`)**
- **Fecha de última actualización:** 2026-12-30
- **Rama Git:** `main`

---

## Resumen de Etapas Completadas

- [x] **Etapa 1 — Auditoría Técnica y Visual (`b0c457c`):** Inspección en vivo de las 6 URLs de Framer, respaldo intacto en `reference/solh-nextjs.zip`, 35 capturas de referencia en `docs/screenshots/`, `docs/auditoria-solha.md` e `docs/inventario-recursos.md`.
- [x] **Etapa 2 — Sistema Visual (`18711f9`):** Migración a `src/app/`, tokens CSS + Tailwind CSS 4 (`--breakpoint-tablet: 810px`, `--breakpoint-desktop: 1200px`), `Poppins` e `Inter` vía `next/font/google`, localización de 18 imágenes en `public/images/`, contratos IRIS/Resend en `src/types/integrations.ts` y `docs/design-system.md`.
- [x] **Etapa 3 — Sistema de Animaciones (`e9e269e`):** Lenis (`1.3.32`) sincronizado con Motion (`15.0.4`), hooks (`useMediaQuery`, `useSolhaBreakpoint`, `useHeaderTheme`), 12 primitivos reutilizables en `src/components/animations/` y `docs/animaciones.md`.
- [x] **Etapa 4 — Arquitectura y Componentes (`c526cb7`):** Logos vectoriales exactos (`SolhaLogo`, `IndomoLogo`), biblioteca de íconos Phosphor/sociales, `Header` (4 variantes), `MobileMenu`, `Footer` (3 variantes), `CtaBanner`, `FloatingWhatsApp`, `GrainOverlay`, tarjetas, `HomeHero`, `YucatanMapSection`, `GalleryLightbox`, `CotizadorPreview`, `ContactFormUI` y `docs/arquitectura.md`.
- [x] **Etapa 5 — Reconstrucción Completa de las 5 Páginas + `#mapa`:**
  - `/` (`src/app/page.tsx`) con las 11 piezas del sitio original + `#mapa`.
  - `/cotizador` (`src/app/cotizador/page.tsx`) — vista visual estática preparada para IRIS (sin iframe Beskar Studio ni lógica comercial).
  - `/galeria` (`src/app/galeria/page.tsx`) — 5 fotos originales + Lightbox con bloqueo de scroll del documento.
  - `/inversion` (`src/app/inversion/page.tsx`) + redirección permanente desde `/inversi%C3%B3n` en `next.config.ts`.
  - `/contacto` (`src/app/contacto/page.tsx`) — info, Google Maps `<iframe>`, formulario visual preparado para Resend (sin envío activo ni simulaciones), footer minimal y sin FAB de WhatsApp.
  - Documentación en `docs/funcionalidades.md`.
- [x] **Etapa 6 — SEO, Accesibilidad y Optimización:** Metadata por página, `metadataBase`, canonical URLs, Open Graph, Twitter Card, favicon (`src/app/icon.png`), `src/app/sitemap.ts`, `src/app/robots.ts`, skip-to-content link, `prefers-reduced-motion`, imágenes locales con `next/image`.
- [x] **Etapa 7 — Validación Técnica y Revisión de Código:**
  - Correcciones aplicadas: variante móvil independiente en `Header` (`phoneDynamicScrollTheme`), smooth scroll unificado en `Enviar Mensaje`, bloqueo de `body.style.overflow` en `GalleryLightbox` y ajuste `aspect-[4/3]` en `PolaroidVideoCard`.
  - `npx tsc --noEmit` → **EXIT 0**.
  - `npm run lint` → **EXIT 0**.
  - `npm run build` → **EXIT 0** (prerender estático de las 5 páginas + SEO routes).
  - `docs/qa-report.md` generado con checklist visual para la validación en navegador del propietario.

---

## Decisiones y Pendientes para Fases Futuras (Post-Entrega)
- **Validación visual en vivo:** El propietario validará las interfaces directamente levantando `npm run dev` (por instrucción explícita durante la Etapa 7).
- **Integración futura con IRIS (`/cotizador`):** Montar adaptador en `CotizadorPreview` vía `mode="iris"` e `irisAdapterSlot`.
- **Integración futura con Resend (`/contacto`):** Implementar Route Handler con credenciales oficiales e inyectarlo en `ContactFormUI` vía `emailService` y `deliveryOptions` (`sendConfirmationEmail`).
- **Confirmación operativa de correo:** Confirmar si la dirección en Hero de `/contacto` (`venta@indomo.com`) debe unificarse con el footer (`ventas@indomo.com`).
