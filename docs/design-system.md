# Sistema Visual (Design System) — SOLHÁ Residencial

**Etapa:** 2 — Sistema Visual  
**Última actualización:** 2026-12-30  
**Fuentes de verdad:** Sitio publicado en Framer (`https://understanding-remember-262170.framer.app/`), capturas de Etapa 1 (`docs/screenshots/`), exportación de referencia (`reference/solh-nextjs.zip`), [docs/auditoria-solha.md](auditoria-solha.md) y [docs/inventario-recursos.md](inventario-recursos.md).  
**Implementación técnica:** [src/app/globals.css](../src/app/globals.css), [src/app/layout.tsx](../src/app/layout.tsx), [src/lib/tokens.ts](../src/lib/tokens.ts), [src/lib/assets.ts](../src/lib/assets.ts).

> **Principio rector:** Este sistema visual pertenece exclusivamente a **SOLHÁ Residencial**. No deriva ni adopta la paleta corporativa de INDOMO (los colores celeste/azul de INDOMO se limitan estrictamente a las 4 barras de su logotipo en el footer).

---

## 1. Paleta de Colores Real

Todos los valores fueron extraídos del DOM computado en vivo y de los tokens `:root` de Framer.

### 1.1. Superficies y Fondos Claros (Arena)
| Token CSS | Clase Tailwind v4 | HEX | RGB | Token Framer Original | Uso Exacto |
|---|---|---|---|---|---|
| `--color-solha-body` | `bg-solha-body` | `#F4F4EA` | `rgb(244, 244, 234)` | `body` background | Fondo raíz del documento (`html`, `body`) |
| `--color-solha-arena` | `bg-solha-arena` / `text-solha-arena` | `#FCFCF2` | `rgb(252, 252, 242)` | `--token-18f004aa` (*Arena*) | Superficie clara principal (Hero `/`, `#features`, `/cotizador`, `/galeria`, Hero `/contacto`, `/inversion` S2), cápsula del header, texto claro sobre azul marino |
| `--color-solha-arena-warm` | `bg-solha-arena-warm` / `border-solha-arena-warm` | `#E3E3CC` | `rgb(227, 227, 204)` | `--token-12d3d31d` | Botones CTA claros (`Variant 2`), botón submit del formulario, FAB WhatsApp, bordes `1px` de `#features`, tarjetas de `/inversion` y barra móvil |
| `--color-solha-arena-hover` | `bg-solha-arena-hover` | `#E6E6CC` | `rgb(230, 230, 204)` | Stop gradiente CTA | Stop secundario en `linear-gradient` de botones CTA Framer |
| `--color-solha-white` | `bg-solha-white` / `text-solha-white` | `#FFFFFF` | `rgb(255, 255, 255)` | `--token-697a44c5` | Marcos polaroid de tarjetas de video, números KPI (`350`, `$550`, `10%`, `$2,500`), popover del menú móvil, bordes de íconos sociales en footer |

### 1.2. Colores de Marca (Azul Marino y Acentos Costeros)
| Token CSS | Clase Tailwind v4 | HEX | RGB | Token Framer Original | Uso Exacto |
|---|---|---|---|---|---|
| `--color-solha-navy` | `bg-solha-navy` / `text-solha-navy` | `#203F56` | `rgb(32, 63, 86)` | `--token-50020b16` (*Azul*) | Fondo de secciones oscuras (`On top` en `/`, Hero `/inversion`, `#form` en `/contacto`), encabezados y cuerpo sobre arena, enlace activo del nav, trazos SVG de íconos Phosphor y logo SOLHÁ |
| `--color-solha-navy-cta` | `bg-solha-navy-cta` | `#203F57` | `rgb(32, 63, 87)` | `Variant 1` CTA | Fondo de botones CTA oscuros (`Contáctanos`, `Cotizar Ahora`, `Enviar Mensaje`, `Ver en Google Maps` sobre mapa) y botón hamburguesa |
| `--color-solha-navy-border` | `border-solha-navy-border` | `#417196` | `rgb(65, 113, 150)` | Hardcoded `::after` | Borde hairline (`1px`) de las 4 tarjetas KPI sobre fondo `#203F56` |
| `--color-solha-sky` | `text-solha-sky` | `#83BBE6` | `rgb(131, 187, 230)` | `--token-0d9313cd` | Párrafos descriptivos y etiquetas KPI sobre fondo `#203F56` (Intro `/`, `Cerca de todo`, subtítulo `#form`, texto select en `/contacto`) |
| `--color-solha-map-road` | `bg-solha-map-road` | `#52B7FF` | `rgb(82, 183, 255)` | `.div-82` (`#mapa`) | Óvalo enmascarado que ilumina radialmente las carreteras en `#mapa` |

### 1.3. Neutros, Texto Secundario, Inputs y Footer
| Token CSS | Clase Tailwind v4 | HEX / RGBA | RGB | Token Framer Original | Uso Exacto |
|---|---|---|---|---|---|
| `--color-solha-olive` | `text-solha-olive` | `#6B6B57` | `rgb(107, 107, 87)` | `--token-fd58cfc7` | Subtítulos de tarjetas de video, línea de distancia en `#features`, línea superior de tarjetas en `/inversion`, estado hover de links del nav |
| `--color-solha-nav-muted` | `text-solha-nav-muted` | `#BABA9B` | `rgb(186, 186, 155)` | Hardcoded nav | Color en reposo de los enlaces inactivos del Header desktop/tablet |
| `--color-solha-neutral-dark` | `text-solha-neutral-dark` | `#222222` | `rgb(34, 34, 34)` | `--token-5221a166` | Neutro oscuro auxiliar |
| `--color-solha-neutral-gray` | `text-solha-neutral-gray` | `#7C7C7C` | `rgb(124, 124, 124)` | `--token-452f7a3b` | Neutro gris auxiliar |
| `--color-solha-input-placeholder` | `text-solha-input-placeholder` | `#999999` | `rgb(153, 153, 153)` | Form input | Placeholder de inputs y trazo del chevron SVG del `<select>` en `/contacto` |
| `--color-solha-input-bg` | *(CSS var)* | `rgba(187, 187, 187, 0.15)` | — | Form input fill | Fondo translúcido de inputs y `<select>` sobre `#203F56` |
| `--color-solha-footer-bg` | `bg-solha-footer-bg` | `#121212` | `rgb(18, 18, 18)` | `.footer-2` | Fondo del bloque inferior del footer |
| `--color-solha-footer-muted` | `text-solha-footer-muted` | `#707070` | `rgb(112, 112, 112)` | `.p-35` | Párrafo descriptivo de INDOMO en columna izquierda del footer |
| `--color-solha-footer-legal` | `text-solha-footer-legal` | `#F0F6FF` | `rgb(240, 246, 255)` | `--token-551847e3` | Textos de barra legal inferior (`2025 Indomo...`, `Términos y condiciones`, `Aviso de privacidad`) |
| `--color-indomo-cyan` / `blue` / `azure` | *(solo SVG logo)* | `#54C0E8` / `#007CBA` / `#3A8DDE` | — | Logo INDOMO | Exclusivo para las barras de color del logotipo INDOMO en el footer |

---

## 2. Tipografía y Jerarquías

### 2.1. Familias Tipográficas (Cargadas vía `next/font/google` con self-hosting automático)
1. **Fuente Display / Encabezados (`--font-display` / `font-display`):** **Poppins**
   - Pesos cargados: **`600` (SemiBold)**, **`700` (Bold)**, **`800` (ExtraBold)**.
   - Uso: Todos los `<h1>`, `<h2>`, títulos de tarjetas de video y textos de navegación del Header/Menú móvil.
2. **Fuente Cuerpo / UI (`--font-body` / `font-sans`):** **Inter**
   - Pesos cargados: **`400` (Regular)**, **`500` (Medium)**, **`600` (SemiBold)**, **`700` (Bold)**.
   - Uso: Párrafos, contadores KPI y unidades, botones CTA, etiquetas y campos de formulario, tarjetas de amenidades/usos y footer.
3. **OpenType Feature Settings observadas en Framer:**
   - `--font-features-editorial: "blwf", "cv03", "cv04", "cv09", "cv11"` aplicada en encabezados, párrafos editoriales, unidades KPI y barra legal.

### 2.2. Escala Tipográfica Completa por Breakpoint

| Rol / Clase Utilitaria | Familia | Peso | Desktop (`>= 1200px`) | Tablet (`810–1199.98px`) | Phone (`<= 809.98px`, inc. `768px`) | Letter Spacing |
|---|---|---|---|---|---|---|
| **H1 Principal** (`.solha-h1`) | Poppins | `800` | `45px` / `54px` (`1.2`) | `40px` / `48px` (`1.2`) | `29px` / `34.8px` (`1.2`) | `-0.9px` / `-0.8px` / `-0.58px` |
| **H2 Sección** (`.solha-h2`) | Poppins | `800` | `35px` / `42px` (`1.2`) | `35px` / `42px` (`1.2`) | `25px` / `30px` (`1.2`) | `-0.7px` / `-0.7px` / `-0.5px` |
| **KPI Número** (`.solha-kpi-number`) | Inter | `700` | `52px` / `52px` (`1.0`) | `52px` / `52px` (`1.0`) | `29px` / `29px` (`1.0`) | `-1.56px` / `-1.56px` / `-0.87px` |
| **KPI Unidad** (`.solha-kpi-unit`) | Inter | `400` | `30px` / `48px` (`1.6`) | `30px` / `48px` (`1.6`) | `16px` / `25.6px` (`1.6`) | `-0.6px` / `-0.6px` / `-0.32px` |
| **Título Polaroid Video** (`.solha-card-title`) | Poppins | `700` | `21px` / `25.2px` (`1.2`) | `21px` / `25.2px` | `21px` / `25.2px` | `0` |
| **Título Amenidad / Uso** (`.solha-amenity-title`) | Inter | `700` | `20px` / `28px` (`1.4`) | `20px` / `28px` | `18px–20px` / `25.2–28px` | `-0.4px` |
| **Cuerpo Editorial / KPI Label / Legal** (`.solha-body`) | Inter | `500` | `18px` / `25.2px` (`1.4`) | `18px` / `25.2px` | `16px–18px` / `22.4–25.2px` | `-0.36px` |
| **Botón CTA** (`.solha-cta-text`) | Inter | `500` | `16px` / `22.4px` (`1.4`) | `16px` / `22.4px` | `16px` / `22.4px` | `-0.32px` |
| **Subtítulo Polaroid / Datos Footer** | Inter | `400` | `16px` / `19.2px` (`1.2`) | `16px` / `19.2px` | `16px` / `19.2px` | `0` |
| **Input / Select Formulario** | Inter | `400` | `14px` / `16.8px` (`1.2`) | `14px` / `16.8px` | `14px` / `16.8px` | `0` |
| **Navegación Header / Popover** (`.solha-nav-text`) | Poppins | `600` | `12px` / `16.8px` (`1.4`) | `12px` / `16.8px` | `12px` / `16.8px` | `0` |

---

## 3. Contenedores, Espaciados y Dimensiones

### 3.1. Anchos Máximos y Contenedores
- **Ancho máximo global de contenido:** `--container-max: 1440px`
- **Ancho interior con padding `30px` (Desktop):** `--container-inner: 1380px` (usado en Header wrapper, KPIs y formulario de `/contacto`)
- **Ancho interior Footer (padding `50px`):** `--container-footer: 1340px`
- **Contenedor de las 3 tarjetas de video (`.fotos`):** `--container-fotos: 1200px` (`padding-inline: 50px`, `gap: 40px`)
- **Canvas de `#mapa` en Desktop 1440px:** `1151px × 530px` (relación ~`2.17:1`; escala proporcionalmente en Tablet/Mobile: `1036×477` en `1366px`, `675×311` en `1024px`, `642×295` en `768px`, `335×154` en `390px`, `274×126` en `360px`).

### 3.2. Escala de Espaciados y Paddings Verificados
| Propósito | Desktop (`>= 1200px`) | Phone (`<= 809.98px`) |
|---|---|---|
| Padding horizontal de página (`--space-page-x`) | `30px` | `20px` |
| Padding horizontal del Footer (`--space-footer-x`) | `50px` | `20px` |
| Padding superior de secciones principales | `150px` (Hero izq, `#ontop`, `/cotizador`, `/galeria`) | `120px–150px` |
| Padding inferior de secciones principales | `100px` (`#ontop`, `/cotizador`), `180px` (`#mapa`), `110px` (Footer) | `60px–100px` |
| Padding de tarjetas KPI | `25px` (`gap: 8px`) | `12px` |
| Padding de tarjetas de amenidad / uso | `20px` (`gap: 16px`, `min-height: 130px`, `height: 196px` desktop) | `16px–20px` (`height: 157px`) |
| Padding de polaroids de video | `10px 10px 20px` (`gap: 20px`) | `10px 10px 20px` |
| Padding interno de botones CTA | `12px` (`height: 46px`, `gap: 10px`) | `12px` |
| Gap estándar entre bloques | `8px`, `10px`, `15px`, `16px`, `20px`, `28px`, `40px`, `50px`, `69px` | Adaptado a 1–2 cols |

---

## 4. Radios, Bordes, Sombras, Degradados, Opacidades y Z-Index

### 4.1. Radios de Borde (`border-radius`)
| Token | Valor | Elementos |
|---|---|---|
| `--radius-cta` | `2px` | Botones CTA (`Contáctanos`, `Cotizar Ahora`, `Ver en Google Maps`, `Enviar Mensaje`), botón hamburguesa |
| `--radius-card` | `4px` | Barra de navegación desktop/móvil, tarjetas KPI, polaroids de video, tarjetas de `#features` e `/inversion`, inputs y botón `Enviar` |
| `--radius-menu-cta` | `8px` | Botón `Contáctanos` dentro del popover móvil |
| `--radius-popover` | `10px` | Tarjeta flotante del menú móvil abierto (`224×269px`) |
| `--radius-gallery` | `12px` | Tarjetas de imagen de `/galeria` y foto ampliada del Lightbox |
| `--radius-scroll-pill` | `50px` | Indicador `ScrollDown` del Hero (`40×60px`) |
| `--radius-full` | `99px` | FAB de WhatsApp (`64×64px`), botones circulares de redes sociales (`40×40px`) |
| `--radius-map-pulse` | `265px` | Óvalo celeste `#52B7FF` en `#mapa` |

### 4.2. Bordes
- **Tarjetas KPI sobre `#203F56`:** `1px solid #417196`
- **Tarjetas `#features` e `/inversion`, caja sticky `#features`, barra móvil clara:** `1px solid #E3E3CC`
- **Botones sociales Footer:** `1px solid #FFFFFF`
- **Scroll Pill Hero:** `1px solid #203F56` (sobre arena)
- **Divisor superior barra legal del Footer:** `1px solid rgba(255, 255, 255, 0.12)`

### 4.3. Sombras, Degradados y Transparencias
- **Sombra del popover móvil:** `--shadow-mobile-menu: 0 10px 20px rgba(0, 0, 0, 0.05)` (tarjetas KPI, polaroids y amenidades NO usan `box-shadow`).
- **Botones CTA (Framer solid gradient):**
  - Oscuro (`Variant 1`): `#203F57` (`linear-gradient(rgb(32, 63, 87) 100%, rgb(230, 230, 204) 100%)`)
  - Claro (`Variant 2`): `#E3E3CC` (`linear-gradient(rgb(227, 227, 204) 100%, rgb(230, 230, 204) 100%)`)
- **Overlay de grano global:** `opacity: 0.05` (`--opacity-grain`), `background-size: 200px 200px`, `background-repeat: repeat`, `pointer-events: none`.
- **Fondo de inputs en `/contacto`:** `rgba(187, 187, 187, 0.15)`.
- **Backdrop Lightbox en `/galeria`:** `rgba(0, 0, 0, 0.72)`.

### 4.4. Escala Z-Index
| Token | Valor | Capa |
|---|---|---|
| `--z-base` | `0` | Fondo base y capas internas |
| `--z-sticky-hero` | `1` | Hero sticky (`Heroe`), columna sticky `#features`, `#mapa` |
| `--z-content-over` | `2` | Contenedor `On top` que desliza sobre el Hero sticky |
| `--z-fab-whatsapp` | `4` | Botón flotante de WhatsApp (`right: 20px; bottom: 20px`) |
| `--z-header` | `8` | Header fijo superior (`top: 12px`) |
| `--z-grain` | `10` | Overlay de textura de grano (`inset: 0`, `pointer-events: none`) |
| `--z-overlay-modal` | `11` | Menú móvil popover y Lightbox de `/galeria` |

---

## 5. Breakpoints Originales de Framer y Mapeo Tailwind CSS 4

Framer utiliza **3 rangos exactos** en todas las páginas de SOLHÁ:

| Tier Framer | Media Query Exacta | Prefijo Tailwind v4 Configurado | Resoluciones de QA Cubiertas |
|---|---|---|---|
| **Phone (Mobile)** | `(max-width: 809.98px)` | *(base mobile-first)* | `360×800`, `390×844`, **`768×1024`** |
| **Tablet** | `(min-width: 810px) and (max-width: 1199.98px)` | `tablet:` (`--breakpoint-tablet: 810px`) | `1024×768` (intermedio) |
| **Desktop** | `(min-width: 1200px)` | `desktop:` (`--breakpoint-desktop: 1200px`) | `1366×768`, `1440×900` |

### Diferencias Clave Desktop vs. Tablet vs. Phone
| Componente / Sección | Desktop (`>= 1200px`) | Tablet (`810–1199.98px`) | Phone (`<= 809.98px`, inc. `768×1024`) |
|---|---|---|---|
| **Header** | Logo `145×53` izq + cápsula horizontal `468×56` der (5 links + CTA) | Igual a Desktop | Barra completa (`margin-inline: 20px`) con logo `119×43` + hamburguesa `48×48` + popover `224×269` |
| **Hero (`/`, `/inversion`, `/contacto`)** | Split horizontal 50/50 (`100vh`, sticky), H1 `45px`, Scroll Pill visible | Split 50/50, H1 `40px`, Scroll Pill visible | Apilado vertical (texto arriba, foto/mapa abajo), H1 `29px`, Scroll Pill oculto |
| **KPIs (`/`)** | 4 columnas en fila, números `52px` | Grid **2×2**, números `52px` | Grid **2×2**, `padding: 12px`, números `29px`, unidades `16px` |
| **Tarjetas Video (`/`)** | 3 columnas (`max-width: 1200px`) | 3 columnas | **1 columna** apilada, H2 `25px` |
| **`#features` (`/`)** | Sticky izq + grid 2×3 der | Sticky izq + grid 2×3 der | Intro estático arriba + **grid 2×3** (no colapsa a 1 col en `390`/`360`) |
| **`/galeria`** | Grid **3 columnas** (`3 + 2`) | Grid 3 columnas | Grid **2 columnas** (`2 + 2 + 1`) |
| **`/contacto` botón `Enviar Mensaje`** | Visible en Hero | Visible en Hero | **Oculto** (`display: none`) |
| **Footer** | 2 columnas + barra legal horizontal | 2 columnas | **1 columna** apilada + barra legal vertical centrada |

---

## 6. Variantes Visuales de Componentes

### 6.1. Botones
1. **CTA Oscuro (`Variant 1`):** Fondo `#203F57`, texto `#FCFCF2`, radio `2px`, altura `46px`, `padding: 12px`, `Inter 500 16px`, ícono starburst `16×22px` opcional (`#FCFCF2`), hover vertical roll-up (`32px`). Usado en Header (`Contáctanos`), Hero `/` (`Cotizar Ahora`), `#features` (`Cotizar Ahora`), `/contacto` (`Enviar Mensaje`, `Ver en Google Maps`).
2. **CTA Arena (`Variant 2`):** Fondo `#E3E3CC`, texto `#203F56`, radio `2px`, altura `46px`, `padding: 12px`, ícono starburst `#203F56`, hover roll-up (`32px`). Usado sobre secciones oscuras y fotos (`#fotos`, `Cerca de todo`, Hero `/inversion`, banners CTA de Footer).
3. **Botón Submit Formulario (`/contacto`):** Ancho `100%`, altura `40px`, fondo `#E3E3CC`, texto `#203F56` / `#000000`, radio `4px`. En Etapa 5 incluirá estados visuales preparados (`idle`, `disabled-pending-integration`, `submitting`, `success`, `error`).
4. **Botón CTA Popover Móvil (`Contáctanos`):** Ancho `100%` (`200px`), altura `41px`, fondo `#203F56`, texto `#FCFCF2`, radio `8px`, `Poppins 600 12px`.

### 6.2. Tarjetas
- **Tarjeta KPI (`/`):** Transparente sobre `#203F56`, borde `1px solid #417196`, radio `4px`, `padding: 25px` (móvil `12px`), alineación izquierda.
- **Tarjeta Polaroid Video (`/`):** Fondo `#FFFFFF`, radio `4px`, `padding: 10px 10px 20px`, video superior `object-fit: cover` + título `Poppins 700 21px #203F56` + subtítulo `Inter 400 16px #6B6B57` centrados.
- **Tarjeta Amenidad / Uso (`/` y `/inversion`):** Transparente sobre `#FCFCF2`, borde `1px solid #E3E3CC`, radio `4px`, `padding: 20px`, `height: 196px` desktop, ícono Phosphor `48×48` centrado + subtítulo `#6B6B57` + título bold `#203F56`.
- **Tarjeta Galería (`/galeria`):** Imagen full-bleed `object-fit: cover`, radio `12px`, sin borde ni texto superpuesto, cursor pointer.

### 6.3. Encabezados (4 Variantes de Header)
1. **`Desktop` (Claro):** Logo SOLHÁ `#203F56` + cápsula `#FCFCF2`.
2. **`Desktop Sepia` (Sobre oscuro):** Logo SOLHÁ `#FCFCF2` + cápsula `#FCFCF2` (usado sobre `On top` en `/`, Hero `/inversion` y `#form` en `/contacto`).
3. **`Phone` (Claro):** Barra `#FCFCF2` con borde `#E3E3CC`, logo `#203F56`, botón hamburguesa `#203F57` con 3 líneas `#FCFCF2`.
4. **`Phone Sepia` (Oscuro):** Barra `#203F56` (o transparente con borde claro sobre `#203F56`), logo `#FCFCF2`, botón hamburguesa `#E3E3CC` con 3 líneas `#203F56` (usado en `/cotizador`, `/galeria` y secciones oscuras de `/`).

### 6.4. Pies de Página (3 Variantes)
1. **Estándar (`/`, `/cotizador`, `/galeria`):** Banner atardecer (`sunset-birds.jpg`) + `"Invierte en un futuro de alta plusvalía."` + CTA arena `"Cotizar ahora"` → `/cotizador` + bloque `#121212`.
2. **Inversión (`/inversion`):** Banner costa turquesa (`inversion-coast.webp`) + `"Plusvalía natural en crecimiento"` + CTA arena `"Cotizar ahora"` → `/cotizador` + bloque `#121212`.
3. **Minimal (`/contacto`):** Bloque `#121212` directo sin banner superior.

---

## 7. Recursos Gráficos Localizados y Gestión de Medios

- **18 imágenes localizadas en `public/images/`** (ver rutas exactas en [src/lib/assets.ts](../src/lib/assets.ts) y [docs/inventario-recursos.md](inventario-recursos.md)):
  - `brand/`: `favicon.png`, `noise-grain.gif`
  - `hero/`: `home-coast.png`, `inversion-beach.webp`
  - `posters/`: `video-1-sunset.png`, `video-2-nature.png`, `video-3-beach.png`
  - `map/`: `yucatan-base.webp`, `yucatan-roads-mask.png`, `yucatan-points-overlay.webp`
  - `footer/`: `sunset-birds.jpg`, `inversion-coast.webp`
  - `gallery/`: `01-coast-mangroves.jpg` .. `05-masterplan-strip.jpg`
  - `cotizador/`: `masterplan-reference.jpg` (referencia visual estática para la interfaz del cotizador sin iframe externo)
- **3 videos MP4** (`12.5 MB`, `360 MB`, `54.4 MB`): mantenidos por URL original en `SOLHA_VIDEOS` para evitar inflar el repositorio Git por encima de los límites de GitHub, acompañados siempre de sus posters localizados.
- **Logotipos e iconografía SVG:** Se reproducirán mediante componentes SVG inline exactos extraídos del original (`SOLHÁ RESIDENCIAL`, `INDOMO DESARROLLOS`, starburst de 8 rayos, WhatsApp, Facebook, Instagram y los 12 íconos Phosphor `24×24` con `stroke-width="1.5"`). No se sustituyen por íconos genéricos.

---

## 8. Ejemplos de Utilización de Tokens

```tsx
// Encabezado editorial sobre fondo arena con breakpoints exactos de Framer
<section className="bg-solha-arena px-5 tablet:px-[30px] py-[100px] desktop:py-[150px]">
  <div className="mx-auto max-w-[1440px]">
    <h1 className="solha-h1 text-solha-navy">
      Un refugio donde la tierra y el mar se encuentran en perfecta armonía.
    </h1>
    <p className="solha-body mt-7 text-solha-navy">
      Solhá es un desarrollo inspirado en la calma, la belleza y la pureza del
      entorno natural de Dzidzantún, Yucatán.
    </p>
  </div>
</section>

// Tarjeta KPI sobre sección azul marino
<div className="rounded-card border border-solha-navy-border p-3 desktop:p-[25px]">
  <p className="solha-body text-solha-sky">Lotes desde</p>
  <div className="mt-2 flex items-baseline gap-2 text-solha-white">
    <span className="solha-kpi-number">350</span>
    <span className="solha-kpi-unit">m²</span>
  </div>
</div>
```

---

## 9. Preparación Arquitectónica para Integraciones Futuras (IRIS y Resend)

Se dejaron definidos en [src/types/integrations.ts](../src/types/integrations.ts) los contratos tipados que separan la UI de la lógica externa:
- **Cotizador → IRIS:** `CotizadorContainerProps` soporta `mode: "static-preview" | "iris"` y un slot `irisAdapterSlot` que permitirá reemplazar la vista estática por el módulo de IRIS en el futuro manteniendo intacto el layout, tokens y responsive de `/cotizador`.
- **Formulario de Contacto → Resend:** `ContactFormPayload`, `ContactFormStatus` y `ContactEmailServiceContract` contemplan notificación de leads y bandera `sendConfirmationEmail` para el futuro envío de confirmación con Resend, sin disparar solicitudes ni simular envíos mientras permanezca inactivo.
