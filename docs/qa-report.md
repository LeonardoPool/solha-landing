# Reporte de QA — SOLHÁ Landing (Etapa 7)

**Fecha:** 2026-12-30  
**Repositorio:** `solha-landing` (Next.js 16.5.3, React 19.3.1, TypeScript 5, Tailwind CSS 4.3.3, Motion 15.0.4, Lenis 1.3.32)

> **Alcance honesto de validación visual:** Al intentar iniciar el servidor local para captura automatizada, el propietario indicó explícitamente: *"yo me encargaré de validar interfaces, solo trabaja en hacer el proyecto"*. Por lo tanto, **la inspección visual en navegador sobre `localhost:3000` queda asignada al propietario** (se incluye checklist abajo). Este reporte documenta estrictamente lo verificado mediante compilación, tipado, linting, revisión estática de código, breakpoints, accesibilidad, SEO y contratos funcionales.

---

## 1. Estado de Validación Técnica (Ejecutado y Aprobado)

| Validación | Comando | Resultado | Detalle |
|---|---|---|---|
| **TypeScript estricto** | `npx tsc --noEmit` | **EXIT 0 (OK)** | 0 errores en toda la base `src/` |
| **ESLint (`eslint-config-next` 16.5.3)** | `npm run lint` | **EXIT 0 (OK)** | 0 errores, 0 warnings |
| **Build de producción (Turbopack)** | `npm run build` | **EXIT 0 (OK)** | Prerender estático de las 5 páginas + `/icon.png` + `/sitemap.xml` + `/robots.txt` + `/_not-found` |

### Rutas generadas en build de producción
- `/` (Static)
- `/cotizador` (Static)
- `/galeria` (Static)
- `/inversion` (Static — con redirección permanente `308` desde `/inversi%C3%B3n`)
- `/contacto` (Static)
- `/icon.png` (Static)
- `/sitemap.xml` (Static)
- `/robots.txt` (Static)

---

## 2. Errores Detectados y Corregidos en Revisión de Código

1. **Contraste de Header móvil en `/inversion` y `/contacto`:** Inicialmente `Header` heredaba el cambio dinámico de desktop también en Phone (`<= 809.98px`), lo que habría pintado la barra móvil de `/inversion` en azul marino en lugar de arena. Se agregó la prop `phoneDynamicScrollTheme` y se configuró explícitamente por ruta (`/`: dinámico; `/cotizador` y `/galeria`: Phone oscuro fijo; `/inversion` y `/contacto`: Phone claro fijo).
2. **Doble salto de ancla en `Enviar Mensaje` (`/contacto`):** El botón tenía simultáneamente `href="#form"` y `onClick={scrollToAnchor}`. Se unificó a botón con `window.history.pushState(null, "", "#form")` + `scrollToAnchor("#form")` para que Lenis realice el desplazamiento suave sin conflicto con el salto nativo.
3. **Bloqueo de scroll en Lightbox (`/galeria`):** Además de pausar Lenis (`pause()` / `resume()`), se agregó bloqueo de `document.body.style.overflow = "hidden"` (con restauración en cleanup) para evitar scroll táctil o en modo `prefers-reduced-motion` mientras el Lightbox está abierto.
4. **Proporción de videos Polaroid (`/`):** Ajustado de `aspect-[16/11]` a `aspect-[4/3]` (`1.33:1`) para acercarse con mayor fidelidad al recuadro de Framer (`326×250` = `1.30:1`).

---

## 3. Verificación Funcional y de Integraciones (Nivel Código)

| Módulo / Página | Estado | Verificación |
|---|---|---|
| `/` (11 elementos + `#mapa`) | Implementado | Header dinámico, `StickyHeroCurtain` + `Parallax -15%`, 4 `KpiCard` (`350 m²`, `$550 m²`, `10%`, `$2,500 MXN`), 3 `PolaroidVideoCard` (`-10°`, `-5°`, `+7°`), `HomeLocationIntroSection`, `YucatanMapSection` (`#mapa`, `scroll-margin-top: 180px`, `MapRoadReveal`), `HomeAmenitiesSection` (`#features`, sticky + grid 2×3 con 6 íconos Phosphor exactos), `Footer variant="sunset"`, `FloatingWhatsApp`. |
| `/cotizador` | Implementado (Estático) | Sin `<iframe>` de Beskar Studio, sin cálculos comerciales, con `masterplan-reference.jpg` local y contrato `CotizadorContainerProps` listo para IRIS. |
| `/galeria` | Implementado | 5 imágenes originales localizadas en grid `2 cols` (`<= 809px`) / `3 cols` (`>= 810px`), Lightbox con `Escape`, clic en fondo y bloqueo de scroll del documento. |
| `/inversion` | Implementado | Hero 50/50 oscuro/playa, 4 `AmenityCard` con íconos diferenciados (`swim`, `house`, `money`, `airplane`), `Footer variant="inversion"`, redirección desde `/inversi%C3%B3n`. |
| `/contacto` | Implementado (Visual) | Hero 50/50 con info, botón `Enviar Mensaje` oculto en `<= 809px`, Google Maps `<iframe>` oficial + CTA `Ver en Google Maps`, `ContactFormUI` con 4 campos originales y contrato preparado para Resend + correo de confirmación, sin envío activo ni simulaciones; `Footer variant="minimal"` y **sin** FAB de WhatsApp. |
| **SEO y Accesibilidad** | Implementado | `metadataBase`, títulos y descripciones por ruta, Open Graph, Twitter Card, `canonical`, favicon (`src/app/icon.png`), `sitemap.ts`, `robots.ts`, `lang="es-MX"`, skip-to-content link, `aria-label`/`aria-current`/`role="dialog"`, `focus-visible`, `prefers-reduced-motion`. |

---

## 4. Checklist de Validación Visual en Vivo (Para el Propietario al ejecutar `npm run dev`)

Al abrir `http://localhost:3000`, se recomienda comprobar visualmente frente a las capturas en `docs/screenshots/` en `1440×900`, `1200×800`, `1024×768`, `810×1080`, `768×1024`, `390×844` y `375×812`:
- [ ] Transición sticky/cortina del Hero y parallax `-15%` en `/`, `/inversion` y `/contacto`.
- [ ] Cambio de color del logotipo `SOLHÁ` en el Header al cruzar entre secciones arena y azul marino.
- [ ] Disparo único de los 4 contadores KPI (`350 m²`, `$550 m²`, `10%`, `$2,500 MXN`).
- [ ] Carga/reproducción de los 3 videos externos en `#fotos` y enderezamiento `-10° / -5° / +7° → 0°`.
- [ ] Revelado radial de carreteras `#52B7FF` en `#mapa` y llegada exacta al hacer clic en `Ubicación` desde `/` y desde otras rutas.
- [ ] Apertura/cierre del Lightbox en `/galeria` (tecla `Escape`, clic fuera, bloqueo de scroll).
- [ ] Menú móvil popover en `768×1024`, `390×844` y `375×812`, sin scroll horizontal (`scrollWidth <= innerWidth`).
- [ ] Ausencia de errores en la consola del navegador.
