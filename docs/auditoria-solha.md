# Auditoría Técnica y Visual — SOLHÁ (Etapa 1)

**Fecha de auditoría:** 2026-12-30  
**Fuente de verdad (sitio publicado en Framer):** `https://understanding-remember-262170.framer.app/`  
**Exportación complementaria analizada:** `reference/solh-nextjs.zip` (copia intacta de `solh-nextjs_(1).zip`, exportado por Full Site Export)  
**Repositorio destino:** `solha-landing` (Next.js 16.5.3, React 19.3.1, TypeScript 5, Tailwind CSS 4.3.3, Motion 15.0.4, lucide-react 1.97.0)

---

## 1. Resumen Ejecutivo del Sitio Original

**SOLHÁ Residencial** (desarrollado por **INDOMO Desarrollos**) es un sitio inmobiliario multipágina para lotes residenciales en **Dzidzantún, Yucatán**, construido en **Framer (`Framer 4f63079`)** con estética editorial costera (paleta arena `#FCFCF2` / azul marino profundo `#203F56` / celeste `#83BBE6` / arena cálida `#E3E3CC`), textura sutil de grano sobre todo el viewport, scroll suave con **Lenis v1.3.8**, y transiciones basadas en scroll (Hero sticky tipo cortina, parallax de imagen, tarjetas polaroid de video que se enderezan con el scroll, mapa ilustrado de Yucatán cuyas carreteras se dibujan radialmente con el scroll, y footer con efecto cortina/revelado).

### Metadatos Globales Verificados en Vivo
- **Título (`<title>`):** `Solhá`
- **Idioma (`lang`):** `es-MX`
- **Meta Description:** `Solhá es un desarrollo inspirado en la calma, la belleza y la pureza del entorno natural de Dzidzantún, Yucatán.`
- **Dominio canónico / `og:url`:** `https://solha.mx/` (y `/galeria`, `/contacto`, etc.)
- **Open Graph:** `og:type="website"`, `og:title="Solhá"`, `og:description` igual a la descripción.
- **Twitter Card:** `summary_large_image`
- **Favicon:** `https://framerusercontent.com/images/4iQaYgzitjxONu3ILdA4nW8kApY.png`
- **Fondo del `<body>`:** `rgb(244, 244, 234)` (`#F4F4EA`)
- **Smooth Scroll:** Lenis v1.3.8 (`https://unpkg.com/lenis@1.3.8/dist/lenis.css`, `smooth: true`, `intensity: 7`, `orientation: vertical`).
- **Overlay global de grano/ruido:** `position: fixed; inset: 0; z-index: 10; pointer-events: none; opacity: 0.05;` con GIF repetido `200×200px` (`https://framerusercontent.com/images/Zc51XICRMXtLRbug4tGLcbo.gif`).

---

## 2. Páginas y Rutas Identificadas

Se inspeccionaron en vivo las **6 URLs oficiales** mediante Chrome DevTools MCP:

| # | Página / Ancla | URL Original en Framer | Ruta Next.js Objetivo | ¿Presente en el ZIP? | Altura Desktop (1440×900) | FAB WhatsApp |
|---|---|---|---|---|---|---|
| 1 | Inicio | `https://understanding-remember-262170.framer.app/` | `/` | Sí (`Home.tsx`, incompleto) | `5576 px` | Sí |
| 2 | Sección Mapa (Ancla) | `https://understanding-remember-262170.framer.app/#mapa` | `/#mapa` | Parcial (sin `id="mapa"` ni animación mask) | Dentro de `/` (`y: 2776`, `h: 760px`) | Sí |
| 3 | Cotizador | `https://understanding-remember-262170.framer.app/cotizador` | `/cotizador` | **NO** | `2472 px` | Sí |
| 4 | Galería | `https://understanding-remember-262170.framer.app/galeria` | `/galeria` | **NO** | ~`2350 px` | Sí |
| 5 | Inversión | `https://understanding-remember-262170.framer.app/inversi%C3%B3n` | `/inversion` *(+ redirect desde `/inversión`)* | Sí (`app/inversiÃ³n/`, mojibake) | ~`3100 px` | Sí |
| 6 | Contacto | `https://understanding-remember-262170.framer.app/contacto` | `/contacto` | Sí (`Contacto.tsx`, degradado) | ~`2150 px` | **NO** |

> **Nota sobre ruta `/inversion`:** El sitio original enlaza a `./inversión` (codificado como `/inversi%C3%B3n`). En Next.js se implementará la URL limpia `/inversion` y se configurará redirección desde `/inversión` (`/inversi%C3%B3n`) para no romper enlaces existentes.

---

## 3. Componentes Globales Compartidos

### 3.1. Header / Navegación (`position: fixed; top: 12px; z-index: 8`)
- **Desktop (`>= 1200px`) y Tablet (`810px – 1199.98px`):**
  - Altura `76px` (`padding: 10px 30px`), contenedor interno `56px` con `justify-content: space-between`.
  - **Izquierda — Logo SVG `SOLHÁ RESIDENCIAL` (`145×53px`, enlace a `/`):**
    - Cambia dinámicamente de variante según la sección bajo el header:
      - Variante clara (`Desktop`): logo en **azul marino `#203F56`** sobre secciones arena (`#FCFCF2`).
      - Variante oscura (`Desktop Sepia`): logo en **arena/blanco `#FCFCF2`** sobre secciones azul marino (`#203F56`) — ocurre en `/` (`y: 900..3535`), `/inversión` (Hero) y `/contacto` (`#form`).
  - **Derecha — Cápsula de navegación (`Bar`, `468×56px`, `bg: #FCFCF2`, `border-radius: 4px`, `padding: 5px 5px 5px 15px`, `gap: 15px`):**
    - 5 enlaces (`Poppins 600, 12px, lh 16.8px`):
      - `Inicio` (`/`)
      - `Cotizador` (`/cotizador`)
      - `Ubicación` (`/#mapa`)
      - `Galería` (`/galeria`)
      - `Inversión` (`/inversion`)
    - Estado inactivo: `#BABA9B`; Hover: `#6B6B57`; Activo: `#203F56`.
    - Botón CTA `Contáctanos` (`/contacto`): `119×46px`, `bg: #203F57`, `color: #FCFCF2`, `border-radius: 2px`, `padding: 12px`, `Inter 500 16px`, con animación hover de **roll-up vertical (`32px`)** usando doble capa de texto.
- **Mobile / Phone (`<= 809.98px`, incluye `768×1024`, `390×844` y `360×800`):**
  - Barra horizontal redondeada (`height: 78px` outer, `58px` inner, `border-radius: 4px`, margen lateral `20px`):
    - Logo `119×43px` a la izquierda + botón hamburguesa cuadrado `48×48px` a la derecha.
    - Variante `Phone` (arena `#FCFCF2` + logo azul + botón azul) y variante `Phone Sepia` (azul/transparente con borde claro + logo blanco + botón arena; en `/cotizador` y `/galeria` inicia directamente con barra azul marino `#203F56` + logo blanco + botón arena).
  - **Menú desplegable abierto (`#overlay`, `z-index: 11`):**
    - Popover flotante alineado a la derecha (`224×269px`, `top: 85px`, `bg: #FFFFFF`, `border-radius: 10px`, `padding: 12px`, `box-shadow: 0 10px 20px rgba(0,0,0,0.05)`).
    - 5 ítems (`200×41px`, `Poppins 600 12px`, `#203F56`) + botón lleno `Contáctanos` (`#203F56` con texto `#FCFCF2`).
    - *Observación en Framer:* al hacer clic en `Ubicación` (`/#mapa`) desde `/` en móvil, el popover no se cerraba automáticamente; en Next.js conviene cerrar el menú limpiamente al navegar al ancla (o documentar la mejora de UX).

### 3.2. Botón Flotante de WhatsApp (FAB)
- Presente en **`/`, `/cotizador`, `/galeria` e `/inversión`**; **AUSENTE en `/contacto`**.
- `position: fixed; right: 20px; bottom: 20px; z-index: 4; width: 64px; height: 64px; border-radius: 99px; background-color: #E3E3CC; padding: 12px`.
- Ícono SVG WhatsApp `40×40px` en color `#203F56`.
- Enlace: `https://walink.co/5mk5ce` (`target="_blank"`).

### 3.3. Footer (`#footer`)
Consta de dos partes configurables según la página:
1. **Banner superior de CTA (`Inversión`, `415px` + espacio superior sobre fondo fotográfico con efecto parallax/cortina):**
   - **En `/`, `/cotizador` y `/galeria`:** Fondo atardecer con aves (`HNAswIOEZrHaICKFXA3hIPHtb4.jpg`), título `"Invierte en un futuro de alta plusvalía."`, párrafo `"Con más del 41 % vendido, Solhá representa una oportunidad segura para quienes buscan hacer crecer su patrimonio. Adquiere tu lote con enganche del 10 % y mensualidades desde $2,500 MXN. La zona está en pleno desarrollo, lo que garantiza una revalorización constante de tu inversión."`, botón arena `"Cotizar ahora"` (en `/` enlaza a `/cotizador`; en Framer vivo en `/cotizador` y `/galeria` no tenía `href`, en Next.js debe enlazar a `/cotizador` o mantener consistencia documentada).
   - **En `/inversión`:** Fondo costa turquesa (`xYjAPCBmWGpJ7YM7hm9Rx5bh1g.webp`), título `"Plusvalía natural en crecimiento"`, párrafo propio sobre la región norte de Yucatán, botón `"Cotizar ahora"` → `/cotizador`.
   - **En `/contacto`:** **Omitido** (pasa directo del formulario `#form` al bloque negro del footer).
2. **Bloque inferior oscuro (`bg: #121212`, `height: 541px` desktop, `padding: 50px 50px 110px`):**
   - **Columna 1:** Logo SVG **INDOMO DESARROLLOS** (`189×42px`, 4 barras `#FFFFFF`, `#54C0E8`, `#007CBA`, `#3A8DDE`) + texto `"Somos INDOMO DESARROLLOS, creamos desarrollos que impulsan el crecimiento del sureste mexicano, ofreciendo inversiones seguras y proyectos con visión a futuro."` (`Inter 500 18px`, `#707070`).
   - **Columna 2 (`Contáctanos`):**
     - `ventas@indomo.com` (texto plano, ícono sobre 24×24 blanco)
     - `(999) 277 - 8110` (texto plano, ícono teléfono 24×24 blanco)
     - `Calle 47 330 a por 50 y 52 BenitoJuárez Norte 97119` (enlace a `https://maps.app.goo.gl/yBjo2dCjJEHVtrSm8`, `target="_blank"`, ícono pin 24×24 blanco)
     - 2 botones circulares `40×40px` (`border: 1px solid #FFFFFF`, `border-radius: 99px`):
       - Facebook → `https://www.facebook.com/INDOMODESARROLLOS`
       - Instagram → `https://www.instagram.com/solha.mx/`
   - **Barra legal inferior (`padding-top: 30px`, borde superior fino, `Inter 500 18px`, `#F0F6FF`):**
     - `2025 Indomo. All rights reserved.` | `Términios y condiciones` *(sic — error tipográfico presente en el original)* | `Aviso de privacidad` (ninguno es enlace clickable en el original).

---

## 4. Auditoría Detallada Página por Página y Sección por Sección

### 4.1. Página Principal (`/`)
Capturas de referencia:
- [home-desktop-hero.png](screenshots/home-desktop-hero.png) | [home-desktop-kpi.png](screenshots/home-desktop-kpi.png) | [home-desktop-videos.png](screenshots/home-desktop-videos.png) | [home-desktop-mapa-intro.png](screenshots/home-desktop-mapa-intro.png) | [home-desktop-mapa.png](screenshots/home-desktop-mapa.png) | [home-desktop-features.png](screenshots/home-desktop-features.png) | [home-desktop-cta.png](screenshots/home-desktop-cta.png) | [home-desktop-footer.png](screenshots/home-desktop-footer.png)
- [home-tablet-hero.png](screenshots/home-tablet-hero.png) | [home-tablet-mapa.png](screenshots/home-tablet-mapa.png) | [home-mobile-hero.png](screenshots/home-mobile-hero.png) | [home-mobile-menu.png](screenshots/home-mobile-menu.png) | [home-mobile-mapa.png](screenshots/home-mobile-mapa.png)

| Propiedad | S1: Hero (`Heroe`) | S2: Intro + KPIs (`#ontop`) | S3: Tarjetas de Video (`#fotos`) | S4: Intro Ubicación (`Cerca de todo`) |
|---|---|---|---|---|
| **Nombre** | Hero Split 50/50 | Intro y 4 Contadores KPI | 3 Tarjetas Polaroid de Video | Encabezado de Ubicación |
| **Altura (1440px)** | `900 px` (`100vh`) | `682 px` (`y: 900..1582`) | `904 px` (`y: 1582..2486`) | `290 px` (`y: 2486..2776`) |
| **Ancho** | `100%` (2 cols `50% / 50%`) | `100%` (max-width `1440px`) | `100%` (contenedor `.fotos` `max-width: 1200px`) | `100%` (`max-width: 1440px`) |
| **Fondo** | Izq: `#FCFCF2` / Der: Foto aérea costa (`nNvL0YfUD...png`) | `#203F56` | `#203F56` (tarjetas `#FFFFFF`) | `#203F56` |
| **Tipografía** | H1: `Poppins 800 45px/54px -0.9px #203F56`; P: `Inter 500 18px/25.2px #203F56` | H1: `Poppins 800 45px/54px #FCFCF2`; P/Label: `Inter 500 18px #83BBE6`; Num: `Inter 700 52px #FFF`; Unidad: `Inter 400 30px #FFF` | H2: `Poppins 800 35px/42px #FCFCF2`; Card H: `Poppins 700 21px #203F56`; Card P: `Inter 400 16px #6B6B57` | H1: `Poppins 800 45px/54px #FCFCF2`; P: `Inter 500 18px/25.2px #83BBE6` |
| **Espaciado** | Izq: `padding: 150px 30px 30px`, `gap: 28px` | `padding: 150px 30px 100px`, `gap: 28px`; KPIs `padding: 30px`, `gap: 10px`, cards `padding: 25px` | `padding: 200px 0 60px`; `.fotos` `padding: 0 50px`, `gap: 40px`; cards `padding: 10px 10px 20px` | `padding: 20px 0 0`, `gap: 8px` |
| **Componentes** | H1, P, CTA `Cotizar Ahora` (`/cotizador`), Scroll Pill animado (`40×60px`), Foto full-bleed | H1, P, 4 KPIs (`350 m²`, `$550 m²`, `10%`, `$2,500 MXN`) con borde `1px solid #417196` | H2 central, CTA `Cotizar ahora` arena, 3 polaroids con `<video autoPlay loop muted playsInline>` | H1, P, CTA `Ver en Google Maps` (`maps.app.goo.gl/GA7qdZkXTbM1nRBQ6`) |
| **Animación** | `position: sticky; top: 0; z-index: 1` (cortina); foto parallax `-15% * scrollY`; scroll dot bounce | `On top` (`z-index: 2`) sube sobre Hero; contadores animan `0→350`, `$328→$550`, `0%→10%`, `$2,425→$2,500` | Scroll-linked un-tilt: Izq `-10°→0°`, Centro `-5°→0°`, Der `+7°→0°` | Scroll suave y hover roll-up en botón |
| **Responsive** | `<= 809px`: apilado vertical (`512+332px`), H1 `29px/34.8px`, Scroll Pill oculto | Tablet `810–1199`: KPIs 2×2; `<= 809px`: KPIs 2×2 (`padding: 12px`, num `29px`, unidad `16px`) | `<= 809px`: 1 columna apilada (`1546–1634px`), H2 `25px/30px` | `<= 809px`: centrado con padding lateral, H1 `29px` |

| Propiedad | S5: Mapa (`#mapa`) | S6: Amenidades / Cercanías (`#features`) | S7: CTA Final + Footer (`#footer`) |
|---|---|---|---|
| **Nombre** | Mapa Ilustrado Animado de Yucatán | Cerca de todo lo que te importa | Invierte en alta plusvalía + Footer INDOMO |
| **Altura (1440px)** | `760 px` (`y: 2776..3536`), canvas `1151×530px` | `838 px` (`y: 3536..4374`) | `1202 px` (`y: 4374..5576`; CTA `415px`, Footer `541px`) |
| **Ancho** | `100%` (`padding: 50px 50px 180px`) | `100%` (`padding: 0 30px 30px`) | `100%` (`max-width: 1440px` CTA; `1340px` interno Footer) |
| **Fondo** | `#203F56` + 4 capas de imagen/máscara | `#FCFCF2` | Foto atardecer (`HNAswIO...jpg`) + `#121212` |
| **Tipografía** | Etiquetas incrustadas en capa PNG/WebP (`Puntos`) | H2: `Poppins 800 35px/42px #203F56`; P: `Inter 500 18px #203F56`; Cards: `Inter 500 18px #6B6B57` + `20px bold #203F56` | H1: `Poppins 800 45px #FCFCF2`; P: `Inter 500 18px #FCFCF2`; Footer desc `#707070`, links `#FCFCF2 16px`, legal `#F0F6FF 18px` |
| **Espaciado** | `scroll-margin-top: 180px`; `padding: 50px 50px 180px` | Sticky left `655×800px` (`padding: 100px 0`); 6 cards `340×196px` (`padding: 20px`, borde `#E3E3CC`) | CTA `padding: 60px 0`; Footer `padding: 50px 50px 110px`, `gap: 69px` |
| **Componentes** | 4 capas: Mapa base, Carretera oculta, Máscara CSS `#52B7FF`, Puntos/etiquetas/pin Solhá | Sticky intro (SunHorizon 48px + H2 + P + CTA) + Grid 2×3 de 6 tarjetas con íconos Phosphor 48px | Banner CTA + CTA `Cotizar ahora` + Logo INDOMO + Contacto + Redes (FB/IG) + Barra legal |
| **Animación** | Pill azul `#52B7FF` (`680×530`, `border-radius: 265px`) escala `0 → 5` con scroll revelando carreteras desde Dzidzantún | Columna izq `position: sticky; top: 0`; tarjetas con scroll reveal `.rv-1` (`opacity 0 → 1`, `scale 0.8 + translateY(98px) → 1/0`) | Efecto cortina / parallax `translateY` en entrada de footer (`.rv-7`) |
| **Responsive** | `768px`: `558px` (`642×295`); `390px`: `391px` (`335×154`); `360px`: `370px` (`274×126`) | `<= 809px`: intro deja de ser sticky y sube arriba; **el grid se mantiene 2×3 incluso en `390px` y `360px`** | `<= 809px`: Footer 1 columna apilada (`797–879px`), barra legal centrada vertical |

#### Análisis específico de `#mapa` (`https://understanding-remember-262170.framer.app/#mapa`)
- **Tecnología:** **NO es un mapa interactivo** (no usa Google Maps JS, Mapbox ni Leaflet). Es una **composición ilustrativa de 4 capas** sincronizada con el scroll:
  1. `Bz3VY0mpJmVecvsxCKHFPFGTxM.webp` — mapa base de la costa yucateca.
  2. `WIkgOD26CQkWjp7IsXWy5QXkY.png` (`opacity: 0`) — capa de trazado vial base.
  3. Capa con `mask-image: url(WIkgOD26CQkWjp7IsXWy5QXkY.png)` conteniendo un óvalo `#52B7FF` (`680×530px`, `border-radius: 265px`, `left: 471px`) centrado sobre Dzidzantún que escala de `scale(0)` a `scale(5)` al scrollear (`y ≈ 2200 → 3536`), produciendo el efecto visual de que las carreteras celestes se irradian desde Solhá hacia Mérida, Progreso, Chicxulub, Telchac Puerto, San Crisanto y Dzilam de Bravo.
  4. `OQJRVZTPb46y5rV4BXOk3khM.webp` — puntos de ciudades, nombres y pin corporativo de Solhá sobre **Dzidzantún**.
- **Navegación por ancla (`#mapa`):**
  - El elemento tiene `id="mapa"` y `scroll-margin-top: 180px`.
  - Carga directa (`/#mapa`) y navegación desde otra página (`/contacto` → `Ubicación`): respeta `scroll-margin-top: 180px`, sin solape con el header fijo.
  - Clic en `Ubicación` estando ya en `/`: en Framer saltaba a `y=2776` ignorando `scroll-margin-top` (solapando 38px superiores); en Next.js aplicaremos `scroll-margin-top: 180px` consistentemente en todos los casos.

#### Detalle exacto de los 6 íconos en `#features` (todos 48×48, stroke `#203F56`, `stroke-width: 1.5`)
1. `A 10 mins de` / **Chabihau** → `Sun` (Phosphor `#2712027116`)
2. `A 10 mins de` / **Santa Clara** → `Sun` (Phosphor `#2712027116`)
3. `A 30 mins de` / **Puerto Progreso** → `Sun` (Phosphor `#2712027116`)
4. `A 50 mins de` / **Plaza La Isla** → `Handbag / Tote` (Phosphor `#1283323699`)
5. `A 50 mins de` / **Museo del Mundo Maya** → `Stool` (Phosphor `#2661577249`)
6. `A 2 horas de` / **Chichen Itza** → `FlipHorizontal` (Phosphor `#27913455`)

---

### 4.2. Cotizador (`/cotizador`)
Capturas de referencia: [cotizador-desktop.png](screenshots/cotizador-desktop.png) | [cotizador-tablet.png](screenshots/cotizador-tablet.png) | [cotizador-mobile.png](screenshots/cotizador-mobile.png) | [cotizador-mobile-360.png](screenshots/cotizador-mobile-360.png)

| Propiedad | S1: Contenedor Cotizador (`#ontop` / `#cotizador`) | S2: CTA + Footer (`#footer`) |
|---|---|---|
| **Nombre** | Encabezado + Embed Interactivo Naboo (Beskar Studio) | Banner Atardecer + Footer INDOMO |
| **Altura (1440px)** | `1150 px` (`docHeight total: 2472px`) | `1322 px` |
| **Ancho** | `100%` (`padding: 150px 30px 100px`, iframe `1365×800px`) | `100%` |
| **Fondo** | `#FCFCF2` | Foto atardecer + `#121212` |
| **Tipografía** | H1 `"Cotizador"`: `Poppins 800 45px/54px -0.9px #203F56` centrado | Estándar del sitio |
| **Componentes** | Header (con `Cotizador` activo) + H1 + `<iframe>` embebido + FAB WhatsApp | Estándar (nota: botón CTA en banner no tiene `href` en Framer) |
| **Interacción** | **App externa embebida:** `<iframe src="https://indomo.beskar.studio/iframe/1" width="100%" height="800" style="border:0;"></iframe>` (**Naboo**): mapa SVG interactivo de 3 zonas clicables (`#_1`, `#_2`, `#_3`), selector de idioma (`Es`/`En`), moneda (`MXN`/`USD`), plazo (`planSelect`, default `24 meses`), pestañas `Resumen Financiero` / `Chepina`, botón `DESCARGAR COTIZACIÓN` y formulario de captura de lead (`#leadName`, `#leadPhone`, `#leadEmail`, `#leadCity`, `ENVIAR Y DESCARGAR`). | Estándar |
| **Responsive** | `<= 809px`: header cambia a barra azul `#203F56` + logo blanco + hamburguesa arena; `padding` lateral `20px`; el iframe conserva `height="800"` fijo (sidebar interno de Naboo colapsa a `<= 768px`). | Estándar apilado 1 col |

> **Hallazgo clave:** El cotizador **NO es un formulario local de Framer**, sino una aplicación SaaS de lotificación interactiva (**Naboo / Beskar Studio**) embebida mediante `<iframe>` en `https://indomo.beskar.studio/iframe/1`, conectada a su propio inventario de lotes en tiempo real y generador de PDF. Para fidelidad funcional total, Next.js debe incrustar exactamente este mismo `<iframe>` (documentando la dependencia externa).

---

### 4.3. Galería (`/galeria`)
Capturas de referencia: [galeria-desktop.png](screenshots/galeria-desktop.png) | [galeria-laptop.png](screenshots/galeria-laptop.png) | [galeria-lightbox.png](screenshots/galeria-lightbox.png) | [galeria-tablet.png](screenshots/galeria-tablet.png) | [galeria-mobile.png](screenshots/galeria-mobile.png) | [galeria-mobile-360.png](screenshots/galeria-mobile-360.png)

| Propiedad | S1: Encabezado + Grid de Galería (`#ontop` / `#fotos`) | S2: CTA + Footer (`#footer`) |
|---|---|---|
| **Nombre** | Galería Fotográfica con Lightbox | Banner Atardecer + Footer INDOMO |
| **Altura (1440px)** | ~`1030 px` | `1322 px` |
| **Ancho** | Contenedor centrado `#FCFCF2`, grid 3 columnas en desktop | `100%` |
| **Fondo** | `#FCFCF2` | Foto atardecer + `#121212` |
| **Tipografía** | H1 `"Galería"`: `Poppins 800 45px/54px -0.9px #203F56` centrado | Estándar |
| **Componentes** | 5 tarjetas de imagen redondeadas (`~12px`, `object-fit: cover`), sin filtros, sin categorías, sin pies de foto. FAB WhatsApp presente. | Estándar |
| **Animación / Interacción** | Clic en cualquier imagen abre **Lightbox modal** (`#overlay`) con imagen ampliada centrada en relación de aspecto original y fondo oscuro translúcido. **Sin botón `×`, sin flechas prev/next.** Se cierra con `Escape` o clic fuera de la imagen (`ArrowRight` no avanza). | Estándar |
| **Responsive** | Desktop (`1440`, `1366`): grid **3 columnas** (fila 1: 3 imgs, fila 2: 2 imgs). `<= 809px` (`768`, `390`, `360`): grid **2 columnas** (`2+2+1`), header barra azul marino con logo blanco. | Estándar apilado 1 col |

---

### 4.4. Inversión (`/inversión` → `/inversion`)
Capturas de referencia: [inversion-desktop.png](screenshots/inversion-desktop.png) | [inversion-desktop-cards.png](screenshots/inversion-desktop-cards.png) | [inversion-laptop.png](screenshots/inversion-laptop.png) | [inversion-tablet.png](screenshots/inversion-tablet.png) | [inversion-mobile.png](screenshots/inversion-mobile.png) | [inversion-mobile-360.png](screenshots/inversion-mobile-360.png)

| Propiedad | S1: Hero Split 50/50 (`Heroe`) | S2: Usos del Terreno (`#ontop` / 4 tarjetas) | S3: Banner Plusvalía + Footer (`#end`) |
|---|---|---|---|
| **Nombre** | Hero Azul Marino / Playa | Un espacio para disfrutar hoy... | Plusvalía natural en crecimiento + Footer |
| **Altura (1440px)** | `900 px` (`100vh`) | ~`980 px` | ~`1200 px` |
| **Ancho** | 2 cols `50% / 50%` | `100%` (`max-width: 1440px`, cards `685×196px` c/u en grid 2×2) | `100%` |
| **Fondo** | Izq: `#203F56` / Der: Foto playa aérea (`pXJKzpKO...webp`) | `#FCFCF2` | Foto costa turquesa (`xYjAPCBm...webp`) + `#121212` |
| **Tipografía** | H1: `Poppins 800 45px/54px #FCFCF2`; P: `Inter 500 18px #FCFCF2` | H1: `Poppins 800 45px/54px #203F56`; P: `Inter 500 18px #203F56`; Cards: `18px #6B6B57` + `20px bold #203F56` | H1: `Poppins 800 45px #FCFCF2`; P: `Inter 500 18px #FCFCF2` |
| **Componentes** | H1 `"Invierte en un destino con futuro"`, P, CTA arena `Cotizar Ahora` (`/cotizador`), Scroll Pill, Foto full-bleed. Logo header **blanco** aquí. | H1, P, Grid 2×2 con **4 íconos Phosphor distintos** (`PersonSimpleSwim`, `HouseLine`, `MoneyWavy`, `AirplaneInFlight`). Logo header cambia a **azul marino**. | Banner `"Plusvalía natural en crecimiento"`, CTA `Cotizar ahora` → `/cotizador`, Footer oscuro INDOMO. FAB WhatsApp presente. |
| **Animación** | Hero sticky cortina + parallax de imagen | Tarjetas con scroll reveal `.rv-1` (`opacity: 0 → 1`, `scale 0.8 + y: 98px → 1/0`) | Parallax/cortina en banner + footer (`.rv-7`) |
| **Responsive** | `<= 809px`: apilado vertical (bloque azul arriba, foto abajo); header arena con logo azul. | `<= 809px`: tarjetas en 1 columna (o 2×2 compacto en `768px`). | Estándar apilado 1 col |

*Nota:* No existen gráficas, calculadoras de ROI, acordeones ni brochures descargables en `/inversión`.

---

### 4.5. Contacto (`/contacto`)
Capturas de referencia: [contacto-desktop.png](screenshots/contacto-desktop.png) | [contacto-desktop-form.png](screenshots/contacto-desktop-form.png) | [contacto-laptop.png](screenshots/contacto-laptop.png) | [contacto-tablet.png](screenshots/contacto-tablet.png) | [contacto-mobile.png](screenshots/contacto-mobile.png) | [contacto-mobile-360.png](screenshots/contacto-mobile-360.png)

| Propiedad | S1: Hero Contacto + Google Maps | S2: Formulario (`#form`) | S3: Footer Oscuro |
|---|---|---|---|
| **Nombre** | Split Info Contacto + Mapa Oficina | Formulario de Contacto | Footer INDOMO (sin banner CTA) |
| **Altura (1440px)** | `900 px` (`100vh`) | ~`750 px` (`form: 472px`) | `541 px` |
| **Ancho** | 2 cols `50% / 50%` | `100%` (`form: 1380px` dentro de `padding: 30px`) | `100%` |
| **Fondo** | Izq: `#FCFCF2` / Der: Google Maps `<iframe>` | `#203F56` | `#121212` |
| **Tipografía** | H1 `"Contáctanos"`: `Poppins 800 45px #203F56`; info: `Inter 500 18px #203F56` | H1: `Poppins 800 45px #FCFCF2`; Subtítulo: `Inter 500 18px #83BBE6`; Labels: `#FCFCF2`; Inputs: `Inter 14px` | Estándar oscuro |
| **Componentes** | Email `venta@indomo.com` *(singular, texto plano)*, Tel `999 277 8110` (`walink.co/5mk5ce`), Dir `Calle 47 330A por 50 y 52 Benito Juárez Norte 97119`, CTA `Enviar Mensaje` (`#form`), Google Maps embed (`Indomo Desarrollos`), botón flotante sobre mapa `Ver en Google Maps` (`maps.app.goo.gl/rLhZ82AigYVHeZHN7`). **Sin FAB WhatsApp.** | `<form>` nativo de Framer: 1) `Nombre` (`required`, ph `"Escribe tu nombre"`), 2) `Teléfono` (`required`, ph `"Escribe teléfono"`), 3) `Correo Electrónico` (opcional, ph `"Escribe tu correo"`), 4) `¿Quién eres?` `<select required>` (`Selecciona una opción…`, `Comprador`, `Asesor`, `Otro`, `Inversor`, `Desarrollador`), botón `Enviar` (`#E3E3CC`, 5 estados: Default/Loading/Disabled/Success/Error). | Footer negro directo, **sin** banner de atardecer |
| **Animación / Interacción** | Hero sticky + clic en `Enviar Mensaje` hace smooth scroll a `#form`. Logo header **azul marino** aquí. | Logo header cambia a **blanco** sobre `#form`. Validación nativa HTML5 al enviar vacío. | Efecto cortina/revelado desde atrás de `#form` |
| **Responsive** | `<= 809px`: apilado vertical (Info → Mapa + botón `Ver en Google Maps` → `#form` → Footer). **El botón `Enviar Mensaje` se OCULTA en `<= 809.98px`.** | Campos 100% ancho, padding reducido | Estándar apilado 1 col |

---

## 5. Auditoría de Comportamiento, Animaciones e Interacciones

1. **Smooth Scroll Global:** Lenis `v1.3.8` suaviza el desplazamiento vertical en todo el sitio.
2. **Hero Sticky tipo Cortina (`position: sticky; top: 0; z-index: 1`):** Aplicado en `/`, `/inversión` y `/contacto`. La sección siguiente (`On top`, `z-index: 2`) se desliza por encima del Hero.
3. **Parallax de Imagen en Hero:** La fotografía del Hero se desplaza verticalmente a `-15%` de `scrollY`.
4. **Cambio dinámico de variante de Header al hacer scroll:** El logo `SOLHÁ RESIDENCIAL` (y el estilo de barra móvil) alterna automáticamente entre azul marino (`#203F56`) y arena/blanco (`#FCFCF2`) al cruzar secciones oscuras y claras.
5. **Contadores KPI animados (`/`):** Se disparan al entrar en viewport desde valores iniciales hasta los reales (`0→350 m²`, `$328→$550 m²`, `0%→10%`, `$2,425→$2,500 MXN`).
6. **Tarjetas Polaroid de Video con enderezamiento ligado al scroll (`/`):** Rotaciones continuas dependientes del progreso del scroll: `-10°→0°` (Izq), `-5°→0°` (Centro), `+7°→0°` (Der).
7. **Revelado radial de carreteras en `#mapa` (`/`):** Óvalo `#52B7FF` enmascarado con `WIkgOD26CQkWjp7IsXWy5QXkY.png` escala `0 → 5` con el scroll desde Dzidzantún.
8. **Columna izquierda sticky en `#features` (`/`):** Permanece fija (`position: sticky; top: 0`) mientras se visualizan las 6 tarjetas 2×3 en `>= 810px`; se vuelve flujo normal (`relative`) en `<= 809px`.
9. **Scroll Reveal de tarjetas de amenidades (`.rv-1`):** En `/` e `/inversión`, las tarjetas entran desde `opacity: 0; transform: scale(0.8) translateY(98px)` con duración `1138ms` y curva `cubic-bezier(0.44, 0, 0.15, 1)`.
10. **Hover roll-up en botones CTA (`Variant 1` / `Variant 2`):** Doble capa de texto (+ ícono starburst opcional) dentro de un contenedor con `overflow: hidden` que se desplaza `32px` hacia arriba al hacer hover.
11. **Indicador Scroll Down en Hero:** Cápsula `40×60px` con punto interno que rebota en bucle vertical (solo `>= 810px`).
12. **Footer con efecto cortina / parallax (`.rv-7`):** Desplazamiento vertical revelado progresivamente al final de la página.
13. **Lightbox de `/galeria`:** Modal centrado al hacer clic en imagen, cierre con `Escape` o clic en el backdrop.

---

## 6. Auditoría Responsive (5 Resoluciones + Breakpoints de Framer)

### Breakpoints Reales Extraídos de Framer (`document.styleSheets`)
- **Desktop:** `@media (min-width: 1200px)` → cubre `1440×900` y `1366×768`.
- **Tablet:** `@media (min-width: 810px) and (max-width: 1199.98px)` → verificado en `1024×768`.
- **Phone (Mobile):** `@media (max-width: 809.98px)` → **Hallazgo crítico:** `768×1024` (iPad vertical) cae dentro del breakpoint **Phone** de Framer, igual que `390×844` y `360×800`.

### Matriz Comparativa de Adaptaciones (Página `/`)

| Resolución | Tier Framer | Altura Doc | Header | Hero & H1 | KPIs | Videos | `#mapa` | `#features` | Footer |
|---|---|---|---|---|---|---|---|---|---|
| **1440×900** | Desktop | `5576 px` | Barra full `76px` | 50/50 (`900px`), H1 `45/54` | 4 cols | 3 cols (`904px`) | `760px` (`1151×530`) | Sticky izq + 2×3 | 2 cols (`541px`) |
| **1366×768** | Desktop | `5469 px` | Barra full `76px` | 50/50 (`768px`), H1 `45/54` | 4 cols | 3 cols (`904px`) | `760px` (`1036×477`) | Sticky izq + 2×3 | 2 cols (`541px`) |
| **1024×768** *(intermedio)* | Tablet (`810–1199`) | `5483 px` | Barra full `76px` | 50/50, H1 `40px` | **2×2** | 3 cols | Canvas `675×311` | Sticky izq + 2×3 | 2 cols |
| **768×1024** | Phone (`<= 809`) | `6416 px` | Barra Phone `78px` + hamburguesa | Apilado, H1 `29/34.8`, sin Scroll Pill | 2×2 (`351px`) | 1 col (`1546px`), H2 `25/30` | `558px` (`642×295`) | Sin sticky + **2×3** | 1 col (`797px`) |
| **390×844** | Phone (`<= 809`) | `6632 px` | Barra Phone `78px` + hamburguesa | Apilado (`512+332`), H1 `29/34.8` | 2×2 (`29px` num) | 1 col (`1634px`) | `391px` (`335×154`) | Sin sticky + **2×3** | 1 col (`857px`) |
| **360×800** | Phone (`<= 809`) | `6748 px` | Barra Phone `78px` + hamburguesa | Apilado (`800px`), H1 `29/34.8` | 2×2 (`29px` num) | 1 col (`1634px`) | `370px` (`274×126`) | Sin sticky + **2×3** | 1 col (`879px`) |

### Adaptaciones clave en páginas secundarias (`<= 809.98px`)
- **`/cotizador`:** Header móvil azul marino con logo blanco; iframe Naboo colapsa sidebar interno y mantiene `height: 800px`.
- **`/galeria`:** Grid cambia de **3 columnas → 2 columnas** (`2+2+1`); header móvil azul marino.
- **`/inversión`:** Hero apilado vertical; header móvil arena con logo azul; tarjetas apiladas.
- **`/contacto`:** Info → Mapa → `#form` → Footer; **el botón `Enviar Mensaje` se oculta**.

---

## 7. Diferencias Críticas entre el ZIP (`solh-nextjs.zip`) y el Sitio Publicado

| # | Aspecto | En el ZIP (`Full Site Export`) | En el Sitio Publicado (Framer Vivo) | Impacto |
|---|---|---|---|---|
| 1 | **Páginas faltantes** | Solo `/`, `/contacto`, `/inversiÃ³n` | 5 páginas + ancla `#mapa`: incluye **`/cotizador`** y **`/galeria`** | Crítico |
| 2 | **Responsive CSS** | **0 `@media` queries** (solo Desktop `1440px`) | 3 breakpoints (`>=1200`, `810–1199.98`, `<=809.98`) + menú móvil | Crítico |
| 3 | **KPIs en `/`** | Congelados en `0 m²`, `$328 m²`, `0%`, `$2,425 MXN` | Animan a **`350 m²`, `$550 m²`, `10%`, `$2,500 MXN`** | Crítico |
| 4 | **Video tarjeta 3 (`/`)** | Duplicó el video de tarjeta 1 (`4006-176282263`) | Video diferente: Pixabay `72566-543910236_medium.mp4` + poster `i6afjH2d...png` | Alto |
| 5 | **Ancla `#mapa` y animación** | Sin `id="mapa"`, sin `scroll-margin-top`, sin `mask-image` | `id="mapa"`, `scroll-margin-top: 180px`, `mask-image` radial `#52B7FF` | Alto |
| 6 | **Formulario `/contacto`** | `<input>`/`<select>` convertidos a `<div>` vacíos | `<input>`/`<select>` reales con validación HTML5 y 5 estados | Crítico |
| 7 | **Mapa `/contacto`** | `<div class="iframe" />` vacío | `<iframe>` Google Maps real de Indomo Desarrollos | Crítico |
| 8 | **Íconos de amenidades** | Repite el mismo ícono en todas las tarjetas de `/` y `/inversión` | Íconos distintos: `Sun`×3, `Handbag`, `Stool`, `FlipHorizontal` (`/`) y `PersonSimpleSwim`, `HouseLine`, `MoneyWavy`, `AirplaneInFlight` (`/inversión`) | Alto |
| 9 | **Redes sociales Footer** | Ambos botones apuntan a Facebook | Facebook (`INDOMODESARROLLOS`) + **Instagram (`solha.mx`)** | Alto |
| 10 | **Codificación ruta Inversión** | Carpeta `app/inversiÃ³n/` (mojibake) | `/inversi%C3%B3n` (en Next.js: `/inversion` + redirect) | Medio |
| 11 | **Header dinámico** | Solo variante estática clara Desktop | Alterna entre `Desktop` / `Desktop Sepia` y `Phone` / `Phone Sepia` | Alto |
| 12 | **Scroll suave** | Sin Lenis | Lenis v1.3.8 activo | Medio |
| 13 | **Assets locales** | Todos en CDN de Framer/Pixabay/Pexels | Todos servidos desde CDN externo (requiere localización/configuración `next/image`) | Medio |

---

## 8. Sistema Visual Preliminar (Resumen para Etapa 2)

- **Paleta oficial:**
  - Azul marino primario (`--color-navy`): `#203F56` / `#203F57`
  - Arena superficie (`--color-sand-light`): `#FCFCF2`
  - Arena fondo base (`--color-sand-bg`): `#F4F4EA`
  - Arena botones / bordes (`--color-sand-warm`): `#E3E3CC` (`#E6E6CC`)
  - Celeste textos sobre oscuro (`--color-sky`): `#83BBE6`
  - Azul brillante mapa (`--color-map-road`): `#52B7FF`
  - Borde KPI sobre oscuro (`--color-navy-border`): `#417196`
  - Oliva/gris texto secundario (`--color-olive`): `#6B6B57`
  - Inactivo nav (`--color-nav-muted`): `#BABA9B`
  - Footer negro (`--color-footer-bg`): `#121212`
  - Footer descripción (`--color-footer-muted`): `#707070`
  - Legal claro (`--color-ice`): `#F0F6FF`
- **Tipografías:** `Poppins` (600, 700, 800) para encabezados, nav y títulos de tarjetas; `Inter` (400, 500, 700) para cuerpo, botones, contadores y footer. Cargar vía `next/font/google` (o local WOFF2) para cero FOUT y máximo rendimiento.
- **Radios:** `2px` (botones CTA), `4px` (nav bar, cards KPI, polaroids, amenidades, inputs), `10px` (popover menú móvil), `12px` (tarjetas galería), `50px` (scroll pill), `99px` (FAB WhatsApp, botones sociales).

---

## 9. Problemas Técnicos, Riesgos y Dependencias Externas

1. **Dependencia externa de `/cotizador` (Beskar Studio / Naboo):** El cotizador interactivo vive en `https://indomo.beskar.studio/iframe/1`. Si el proveedor cambia su política `X-Frame-Options`/`CSP` o cae el servicio, el iframe dejaría de cargar. No contamos con credenciales ni backend propio de inventario de lotes; se integrará fielmente el iframe oficial con estado de carga y fallback limpio.
2. **Backend del formulario de `/contacto`:** En Framer es un formulario nativo sin webhook público documentado. En Next.js se implementará un **Route Handler (`/api/contact`)** preparado (validación server-side + integración configurable mediante variables de entorno, p. ej. Resend/SMTP/Webhook sin secretos en código) y se documentarán las credenciales necesarias para producción, evitando simular envíos exitosos falsos si no está configurado.
3. **Videos externos (Pixabay y Pexels):** El video 2 apunta a una URL de descarga directa de Pexels (`https://www.pexels.com/es-es/download/video/30219104/`) que puede sufrir rate-limiting o redirecciones lentas; conviene descargar/localizar los 3 videos optimizados y todas las imágenes de `framerusercontent.com` en `public/` durante la reconstrucción para eliminar dependencia del CDN de Framer.
4. **Inconsistencias textuales del sitio original (fidelidad vs corrección):**
   - Footer legal: `"Términios y condiciones"` (typo) y `"BenitoJuárez"` (sin espacio), ambos sin enlace.
   - Email: `"venta@indomo.com"` en Hero de `/contacto` vs `"ventas@indomo.com"` en el Footer.
   - Botón `"Cotizar ahora"` en el banner de footer de `/cotizador` y `/galeria` no tenía `href` en Framer.
   - *Recomendación:* Confirmar con el usuario al aprobar Etapa 1 si desea conservar los typos literales por fidelidad extrema o corregirlos.
5. **Next.js 16.5.3 con `cacheComponents: true`:** Tener en cuenta la configuración actual en `next.config.ts` y leer la documentación local en `node_modules/next/dist/docs/` antes de escribir código de rutas/API en etapas posteriores.

---

## 10. Arquitectura Recomendada y Plan de Implementación

### Arquitectura Propuesta (`src/` o `app/` raíz)
Dado que el proyecto existente usa `app/` en raíz (con `@/*: ["./*"]` en `tsconfig.json`), podemos migrar limpiamente a `src/` (como sugiere la Etapa 4) o mantener `app/` con `components/`, `lib/`, `hooks/`, `types/`, `styles/`. Se recomienda adoptar `src/` para mantener máxima limpieza y apego a la especificación del proyecto:
- `src/app/layout.tsx`, `page.tsx`, `cotizador/page.tsx`, `galeria/page.tsx`, `inversion/page.tsx`, `contacto/page.tsx`, `api/contact/route.ts`, `sitemap.ts`, `robots.ts`
- `src/components/layout/` (`Header.tsx`, `MobileMenu.tsx`, `Footer.tsx`, `FloatingWhatsApp.tsx`, `GrainOverlay.tsx`, `SmoothScrollProvider.tsx`)
- `src/components/ui/` (`AnimatedButton.tsx`, `SolhaLogo.tsx`, `IndomoLogo.tsx`, `ScrollIndicator.tsx`, `PhosphorIcons.tsx`)
- `src/components/animations/` (`ScrollReveal.tsx`, `AnimatedCounter.tsx`, `ParallaxImage.tsx`, `StickyHeroCurtain.tsx`)
- `src/components/sections/` (`HomeHero.tsx`, `KpiSection.tsx`, `VideoCardsSection.tsx`, `LocationIntroSection.tsx`, `YucatanMapSection.tsx`, `AmenitiesSection.tsx`, `InversionHero.tsx`, `InversionUseCases.tsx`, `ContactHero.tsx`, `ContactFormSection.tsx`)
- `src/components/gallery/` (`GalleryGrid.tsx`, `GalleryLightbox.tsx`)
- `src/components/cotizador/` (`CotizadorEmbed.tsx`)
- `src/data/` (`siteContent.ts`, `navigation.ts`, `gallery.ts`)

### Plan de Implementación por Etapas
- **Etapa 2 — Sistema Visual:** Crear `docs/design-system.md`, tokens CSS en `globals.css` / Tailwind v4 `@theme`, configurar `Poppins` e `Inter` con `next/font/google`, descargar/localizar assets originales a `public/`.
- **Etapa 3 — Sistema de Animaciones:** Documentar `docs/animaciones.md`, implementar `SmoothScrollProvider` (Lenis opcional o Motion), `AnimatedButton`, `AnimatedCounter`, `ScrollReveal`, `StickyHeroCurtain`, `YucatanMapSection` (scroll-linked mask scale), `VideoCardsSection` (scroll-linked rotation), respetando `prefers-reduced-motion`.
- **Etapa 4 — Arquitectura y Componentes:** Documentar `docs/arquitectura.md`, construir layout compartido (`Header` con detección de sección oscura/clara, `MobileMenu`, `Footer` configurable, `FloatingWhatsApp`, `GrainOverlay`) e iconografía exacta.
- **Etapa 5 — Reconstrucción de las 5 Páginas + `#mapa`:** Implementar `/`, `/#mapa`, `/cotizador`, `/galeria`, `/inversion` (+ redirect `/inversión`), `/contacto` y `/api/contact`; documentar `docs/funcionalidades.md`.
- **Etapa 6 — Optimización:** Imágenes con `next/image`, lazy loading de videos/iframes, SEO completo (`metadata`, OG, favicon, `sitemap.ts`, `robots.ts`), auditoría de accesibilidad (teclado, foco, ARIA, contraste).
- **Etapa 7 — QA y Comparación Visual:** Comparar lado a lado Framer vs Next.js en las 5 resoluciones (`1440`, `1366`, `768`, `390`, `360`), validar `tsc`, `lint` y `build`, y emitir `docs/qa-report.md`.
