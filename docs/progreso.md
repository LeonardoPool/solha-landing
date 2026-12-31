# Control de Progreso — Reconstrucción SOLHÁ en Next.js

## Estado Actual
- **Etapa actual:** **ETAPA 1 — AUDITORÍA TÉCNICA Y VISUAL (COMPLETADA — EN ESPERA DE REVISIÓN Y AUTORIZACIÓN)**
- **Fecha de última actualización:** 2026-12-30
- **Rama Git:** `main`

---

## Tareas Completadas (Etapa 1)
- [x] Inspección del entorno de trabajo (`solha-landing` con Next.js 16.5.3, React 19.3.1, TS 5, Tailwind CSS 4.3.3, Motion 15.0.4, lucide-react 1.97.0).
- [x] Respaldo intacto de la exportación de Framer en `reference/solh-nextjs.zip` y extracción temporal de análisis sin modificar el original.
- [x] Análisis exhaustivo de archivos TSX, `styles.module.css`, `globals.css`, dependencias, fuentes, íconos y referencias CDN del ZIP.
- [x] Auditoría en vivo mediante Chrome DevTools MCP de las **6 URLs oficiales**:
  - [x] `https://understanding-remember-262170.framer.app/`
  - [x] `https://understanding-remember-262170.framer.app/#mapa`
  - [x] `https://understanding-remember-262170.framer.app/cotizador`
  - [x] `https://understanding-remember-262170.framer.app/galeria`
  - [x] `https://understanding-remember-262170.framer.app/inversi%C3%B3n`
  - [x] `https://understanding-remember-262170.framer.app/contacto`
- [x] Auditoría interactiva (scroll lento/rápido, parallax, sticky hero/features, hover roll-up, KPIs animados, `#mapa` radial mask, anclas, menú móvil, Naboo iframe, lightbox de galería, validación de formulario de contacto).
- [x] Auditoría responsive en `1440×900`, `1366×768`, `1024×768` (breakpoint intermedio Tablet), `768×1024`, `390×844` y `360×800`.
- [x] Captura y almacenamiento organizado de **35 capturas de referencia** en `docs/screenshots/`.
- [x] Generación de documentación de Etapa 1:
  - `docs/auditoria-solha.md`
  - `docs/inventario-recursos.md`
  - `docs/progreso.md`

---

## Tareas Pendientes
- [ ] **Revisión y autorización del usuario** para iniciar la Etapa 2.
- [ ] **Etapa 2 — Sistema Visual:** `docs/design-system.md`, tokens CSS/Tailwind v4, fuentes (`Poppins` + `Inter`), descarga/localización de recursos.
- [ ] **Etapa 3 — Sistema de Animaciones:** `docs/animaciones.md`, implementación de animaciones Motion + `prefers-reduced-motion`.
- [ ] **Etapa 4 — Arquitectura y Componentes:** `docs/arquitectura.md`, layout compartido y biblioteca de componentes reutilizables.
- [ ] **Etapa 5 — Reconstrucción de Páginas:** `/`, `/#mapa`, `/cotizador`, `/galeria`, `/inversion` (+ redirect `/inversión`), `/contacto`, `/api/contact` y `docs/funcionalidades.md`.
- [ ] **Etapa 6 — Optimización:** Rendimiento, `next/image`, SEO (`metadata`, OG, `sitemap.ts`, `robots.ts`), accesibilidad.
- [ ] **Etapa 7 — QA y Comparación Visual:** Comparación lado a lado en las 5 resoluciones, `tsc --noEmit`, `npm run lint`, `npm run build` y `docs/qa-report.md`.

---

## Archivos Creados / Modificados en Etapa 1
- `reference/solh-nextjs.zip` (copia de referencia intacta)
- `docs/auditoria-solha.md`
- `docs/inventario-recursos.md`
- `docs/progreso.md`
- `docs/screenshots/*.png` (35 capturas de referencia)

*(Ningún archivo de código de la aplicación Next.js ha sido modificado todavía, respetando la regla de no iniciar implementación durante la Etapa 1.)*

---

## Errores / Limitaciones Detectadas
1. **Conexión inicial a Chrome DevTools:** Requirió activar `chrome://inspect/#remote-debugging` en el equipo del usuario; una vez habilitado (`127.0.0.1:9222`), la auditoría en vivo se ejecutó al 100%.
2. **Limitaciones severas del ZIP `solh-nextjs_(1).zip`:** Omitió `/cotizador`, `/galeria`, todo el CSS responsive (`@media`), el ancla y máscara de `#mapa`, el video #3, los valores finales de KPIs, los íconos diferenciados de amenidades, el enlace de Instagram, el iframe de Google Maps y los campos reales del formulario de `/contacto`.
3. **Inconsistencias del sitio original en Framer a confirmar con el usuario:**
   - Typo `"Términios y condiciones"` y `"BenitoJuárez"` sin espacio en el footer.
   - Email `"venta@indomo.com"` (singular) en Hero de `/contacto` vs `"ventas@indomo.com"` (plural) en el footer.
   - Botón `"Cotizar ahora"` del banner de footer en `/cotizador` y `/galeria` sin `href` en Framer.

---

## Decisiones Técnicas Preliminares
- Usar los **breakpoints exactos de Framer** (`>= 1200px`, `810px–1199.98px`, `<= 809.98px`) para reproducir con exactitud las transiciones visuales en `768×1024`, `390×844` y `360×800`.
- Preservar el iframe oficial de Beskar Studio (`https://indomo.beskar.studio/iframe/1`) en `/cotizador` para fidelidad funcional total.
- Implementar `/inversion` como URL limpia con redirección desde `/inversión` (`/inversi%C3%B3n`).
- Preparar un Route Handler `/api/contact` configurable por variables de entorno para el formulario de `/contacto` (sin inventar credenciales ni simular envíos exitosos falsos).
- Localizar imágenes y videos originales en `public/` para eliminar dependencia directa del CDN de Framer/Pexels/Pixabay.

---

## Siguiente Actividad
**DETENERSE** y presentar el informe final de la **Etapa 1** al usuario. Esperar revisión, definición sobre las inconsistencias menores detectadas y autorización explícita para avanzar a la **Etapa 2 (Sistema Visual)**.
