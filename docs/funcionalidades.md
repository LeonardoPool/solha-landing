# Funcionalidades e Integraciones — SOLHÁ Residencial

**Última actualización:** 2026-12-30  
**Rutas implementadas:** `/`, `/#mapa`, `/cotizador`, `/galeria`, `/inversion` (+ redirección permanente desde `/inversi%C3%B3n`), `/contacto`, `/sitemap.xml`, `/robots.txt`.

---

## 1. Clasificación de Funcionalidades

### 1.1. Elementos Visuales y Composición
- **Página principal (`/`):** Hero split 50/50 sticky con cortina y parallax (`-15%`), introducción + 4 KPIs (`350 m²`, `$550 m²`, `10%`, `$2,500 MXN`), 3 Polaroids de video con enderezamiento ligado al scroll (`-10°`, `-5°`, `+7°` → `0°`), encabezado de ubicación, `#mapa` ilustrado de 4 capas con revelado radial `#52B7FF`, `#features` con columna izquierda sticky y 6 cercanías en grid 2×3, banner CTA atardecer y footer oscuro INDOMO.
- **Inversión (`/inversion`):** Hero 50/50 oscuro/playa, grid 2×2 de 4 usos del terreno con íconos Phosphor diferenciados (`swim`, `house`, `money`, `airplane`) y banner personalizado de costa turquesa.
- **Overlay global de grano (`GrainOverlay`):** Textura `noise-grain.gif` (`opacity: 0.05`, `pointer-events-none`) en todas las rutas.

### 1.2. Funcionalidades Interactivas Locales (Activas)
- **Navegación multipágina + anclas:** Header dinámico con 4 variantes (`Desktop`, `Desktop Sepia`, `Phone`, `Phone Sepia`), enlaces activos, scroll suave con **Lenis** y navegación a `/#mapa` (`scroll-margin-top: 180px`) y `/contacto#form` (`scroll-margin-top: 96px`).
- **Menú móvil (`<= 809.98px`):** Popover flotante derecho con animación, cierre por `Escape`, clic en el fondo y cierre automático al seleccionar una ruta o ancla.
- **Botones CTA animados (`AnimatedButton` / `RollingTextButton`):** Roll-up vertical de `32px`, variantes `navy` y `arena`, estados `hover`, `focus-visible` y `active`. Todos los CTA «Cotizar ahora» / «Cotizar Ahora» apuntan unificadamente a `/cotizador`.
- **Galería (`/galeria`):** 5 fotografías originales en grid responsive (`3 cols` `>= 810px` / `2 cols` `<= 809.98px`) con **Lightbox** funcional (cierre con `Escape` y clic en el fondo, bloqueo de scroll del documento y pausa de Lenis mientras está abierto).
- **Enlaces externos verificados:**
  - WhatsApp FAB (`https://walink.co/5mk5ce`) presente en `/`, `/cotizador`, `/galeria` e `/inversion`; ausente en `/contacto` (teléfono clickable en Hero de `/contacto`).
  - Google Maps: desarrollo (`GA7qdZkXTbM1nRBQ6`), oficina Hero (`rLhZ82AigYVHeZHN7`), oficina Footer (`yBjo2dCjJEHVtrSm8`) y mapa embebido `<iframe>` de Indomo Desarrollos en `/contacto`.
  - Redes sociales Footer: Facebook (`INDOMODESARROLLOS`) e Instagram (`solha.mx`).
- **Redirección de URL con acento:** `/inversi%C3%B3n` → `/inversion` (308 permanente en `next.config.ts`).

### 1.3. Integraciones Futuras Preparadas (Desactivadas por Decisión Definitiva)
1. **Cotizador → IRIS (`/cotizador`):**
   - Actualmente muestra `CotizadorPreview` en `mode="static-preview"` con la composición visual y el masterplan local (`/images/cotizador/masterplan-reference.jpg`).
   - Sin `<iframe>` de Beskar Studio, sin cálculos comerciales y sin llamadas externas.
   - Contrato preparado en `src/types/integrations.ts` (`CotizadorContainerProps`: `mode="iris"`, `irisAdapterSlot`) para conectar el módulo oficial de IRIS sin modificar layout ni estilos.
2. **Formulario de Contacto → Resend (`/contacto`):**
   - Actualmente muestra `ContactFormUI` con los 4 campos originales (`Nombre` requerido, `Teléfono` requerido, `Correo Electrónico` opcional, `¿Quién eres?` select requerido con 5 opciones) y validación nativa HTML5.
   - Sin envío activo, sin peticiones externas, sin credenciales ni falsas confirmaciones de éxito.
   - Contrato preparado en `src/types/integrations.ts` (`ContactFormPayload`, `ContactFormStatus`, `ContactEmailServiceContract`, `ContactEmailDeliveryOptions.sendConfirmationEmail`) para conectar Resend y correos de confirmación en producción sin reconstruir la UI.
   - **Nota editorial documentada:** El footer mantiene `ventas@indomo.com` y el hero de `/contacto` mantiene `venta@indomo.com` del sitio original hasta que se confirme la dirección operativa definitiva.
