# Control de Progreso — Reconstrucción SOLHÁ en Next.js

## Estado Actual
- **Etapa actual:** **ETAPA 2 — SISTEMA VISUAL (COMPLETADA Y VALIDADA)**
- **Siguiente etapa:** **ETAPA 3 — SISTEMA DE ANIMACIONES**
- **Fecha de última actualización:** 2026-12-30
- **Rama Git:** `main`

---

## Decisiones Funcionales y Editoriales Definitivas (Aprobadas)
1. **Cotizador (`/cotizador`):**
   - Interfaz visual estática fiel al diseño, dimensiones, distribución y responsive del original en Framer.
   - **No** se integrará el `<iframe>` de Beskar Studio ni se desarrollarán cálculos comerciales todavía.
   - Preparado mediante contratos en `src/types/integrations.ts` (`CotizadorContainerProps`, `mode: "static-preview" | "iris"`, `irisAdapterSlot`) para sustituir limpiamente por la integración oficial con **IRIS** en el futuro.
2. **Formulario de Contacto (`/contacto`):**
   - Reproducción visual fiel de los campos y controles originales, sin envío funcional activo.
   - Preparado mediante contratos en `src/types/integrations.ts` (`ContactFormPayload`, `ContactFormStatus`, `ContactEmailServiceContract` con opción `sendConfirmationEmail`) para integración futura con **Resend** (incluyendo correo de confirmación).
   - **No** realiza solicitudes externas, **no** simula envíos exitosos ni define credenciales o variables de entorno.
3. **Correcciones editoriales aprobadas:**
   - `Términios y condiciones` → **`Términos y condiciones`**.
   - `BenitoJuárez` → **`Benito Juárez`**.
   - Todos los CTA «Cotizar ahora» / «Cotizar Ahora» unificados hacia **`/cotizador`**.
   - Footer conserva **`ventas@indomo.com`**; se mantiene documentada la discrepancia con `venta@indomo.com` (Hero de `/contacto`) hasta confirmación operativa.

---

## Tareas Completadas

### Etapa 1 — Auditoría Técnica y Visual (Aprobada — Commit `b0c457c`)
- [x] Inspección del entorno y respaldo intacto de `reference/solh-nextjs.zip`.
- [x] Análisis completo del ZIP exportado y auditoría en vivo de las 6 URLs de Framer en Chrome.
- [x] Auditoría interactiva, de animaciones y responsive en `1440×900`, `1366×768`, `1024×768`, `768×1024`, `390×844` y `360×800`.
- [x] Captura y archivo de 35 pantallas de referencia en `docs/screenshots/`.
- [x] Generación de `docs/auditoria-solha.md`, `docs/inventario-recursos.md` y `docs/progreso.md`.

### Etapa 2 — Sistema Visual (Completada y Validada)
- [x] Instalación de dependencias (`npm install`, 0 vulnerabilidades) y lectura de documentación local de Next.js 16.5.3 (`css.md`, `fonts.md`, `project-structure.md`).
- [x] Extracción exhaustiva de tokens reales desde Framer en vivo, capturas de Etapa 1 y `styles.module.css` del ZIP (colores, tipografía, escalas por breakpoint, `font-feature-settings`, contenedores, paddings, gaps, radios, bordes, sombras, opacidades, z-index y curvas de transición).
- [x] Migración limpia de `app/` raíz a `src/app/` y actualización de alias `@/*` → `./src/*` en `tsconfig.json`.
- [x] Implementación de tokens globales y mapeo Tailwind CSS 4 (`@theme inline`) con breakpoints exactos de Framer (`--breakpoint-tablet: 810px`, `--breakpoint-desktop: 1200px`) en `src/app/globals.css`.
- [x] Configuración de fuentes oficiales **Poppins** (`600`, `700`, `800`) e **Inter** (`400`, `500`, `600`, `700`) vía `next/font/google` (self-hosted), `lang="es-MX"`, favicon (`src/app/icon.png`) y metadatos base en `src/app/layout.tsx`.
- [x] Descarga y localización de las **18 imágenes originales** en `public/images/` (eliminando dependencia del CDN de Framer para imágenes).
- [x] Creación de registros y contratos tipados: `src/lib/tokens.ts`, `src/lib/assets.ts` y `src/types/integrations.ts`.
- [x] Documentación completa en `docs/design-system.md` y actualización de rutas locales en `docs/inventario-recursos.md`.
- [x] Validación QA completa de Etapa 2:
  - `npm run build` → **EXIT 0** (compilado en 3.2s con Turbopack, TypeScript 2.3s, prerender estático de `/`, `/_not-found`, `/icon.png`).
  - `npx tsc --noEmit` → **EXIT 0** (0 errores).
  - `npm run lint` → **EXIT 0** (0 errores, 0 warnings).

---

## Tareas Pendientes
- [ ] **Etapa 3 — Sistema de Animaciones:** `docs/animaciones.md`, implementación de primitivos Motion (`useScroll`, `useTransform`, `useInView`, `AnimatePresence`, `prefers-reduced-motion`).
- [ ] **Etapa 4 — Arquitectura y Componentes:** `docs/arquitectura.md`, layout compartido (`Header` con 4 variantes, `MobileMenu`, `Footer` con 3 variantes, `FloatingWhatsApp`, `GrainOverlay`) e iconografía SVG exacta.
- [ ] **Etapa 5 — Reconstrucción de Páginas:** `/`, `/#mapa`, `/cotizador` (vista estática preparada para IRIS), `/galeria`, `/inversion` (+ redirect `/inversión`), `/contacto` (formulario visual preparado para Resend) y `docs/funcionalidades.md`.
- [ ] **Etapa 6 — Optimización:** Rendimiento, `next/image`, SEO (`metadata`, OG, `sitemap.ts`, `robots.ts`), accesibilidad.
- [ ] **Etapa 7 — QA y Comparación Visual:** Comparación lado a lado en las 5 resoluciones, validación `tsc`/`lint`/`build` y `docs/qa-report.md`.

---

## Archivos Creados / Modificados en Etapa 2
- **Creados:**
  - `docs/design-system.md`
  - `src/app/globals.css`
  - `src/app/layout.tsx`
  - `src/app/page.tsx` *(placeholder de verificación de tokens — sin implementación de páginas aún)*
  - `src/app/icon.png`
  - `src/lib/tokens.ts`
  - `src/lib/assets.ts`
  - `src/types/integrations.ts`
  - `public/images/brand/{favicon.png,noise-grain.gif}`
  - `public/images/hero/{home-coast.png,inversion-beach.webp}`
  - `public/images/posters/{video-1-sunset.png,video-2-nature.png,video-3-beach.png}`
  - `public/images/map/{yucatan-base.webp,yucatan-roads-mask.png,yucatan-points-overlay.webp}`
  - `public/images/footer/{sunset-birds.jpg,inversion-coast.webp}`
  - `public/images/gallery/{01-coast-mangroves.jpg..05-masterplan-strip.jpg}`
  - `public/images/cotizador/masterplan-reference.jpg`
- **Modificados:**
  - `tsconfig.json` (`@/*` → `./src/*`)
  - `docs/inventario-recursos.md` (agregada columna de rutas locales `public/images/`)
  - `docs/progreso.md`
- **Migrados:**
  - Carpeta raíz `app/` reemplazada por `src/app/` (requerido por Next.js App Router para reconocer `src/app/`).

---

## Problemas Encontrados y Soluciones (Etapa 2)
1. **Dependencias no instaladas al clonar:** `node_modules/` no existía inicialmente; se ejecutó `npm install` (355 paquetes, 0 vulnerabilidades) antes de leer la documentación local de Next.js 16.5.3 y ejecutar validaciones.
2. **Peso de videos originales (hasta 360 MB):** La verificación HTTP `HEAD` detectó que los 3 MP4 externos pesan `12.5 MB`, `360 MB` (Pexels 4K) y `54.4 MB`. Para no romper límites de GitHub (>100 MB por archivo), se localizaron las **18 imágenes** (~10.9 MB en total) en `public/images/` y se mantuvieron los 3 videos referenciados por URL original en `src/lib/assets.ts` junto con sus 3 posters localizados.
3. **Conflicto potencial `app/` vs. `src/app/`:** Next.js ignora `src/app/` si existe `app/` en raíz; se completó la migración limpia a `src/app/` actualizando `tsconfig.json` y validando el build estático.

---

## Siguiente Actividad
Iniciar la **Etapa 3 — Sistema de Animaciones** cuando se indique continuar (`docs/animaciones.md` y capa reutilizable de animaciones Motion).
