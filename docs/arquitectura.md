# Arquitectura Frontend y Componentes — SOLHÁ Residencial

**Etapa:** 4 — Arquitectura y Componentes  
**Última actualización:** 2026-12-30  
**Stack:** Next.js 16.5.3 (App Router, Turbopack), React 19.3.1, TypeScript 5 (`strict`), Tailwind CSS 4.3.3, Motion 15.0.4, Lenis 1.3.32.

---

## 1. Estructura de Carpetas

```text
solha-landing/
├── docs/
│   ├── auditoria-solha.md       # Etapa 1 — Auditoría técnica y visual
│   ├── inventario-recursos.md   # Etapas 1–2 — Inventario completo y rutas locales
│   ├── design-system.md         # Etapa 2 — Tokens, tipografía, breakpoints y variantes
│   ├── animaciones.md           # Etapa 3 — Catálogo de animaciones Motion + Lenis
│   ├── arquitectura.md          # Etapa 4 — Este documento
│   ├── progreso.md              # Control continuo de etapas y decisiones
│   └── screenshots/             # 35 capturas de referencia de Framer
├── public/
│   └── images/                  # 18 imágenes originales localizadas
│       ├── brand/               # favicon.png, noise-grain.gif
│       ├── hero/                # home-coast.png, inversion-beach.webp
│       ├── posters/             # video-1-sunset.png, video-2-nature.png, video-3-beach.png
│       ├── map/                 # yucatan-base.webp, yucatan-roads-mask.png, yucatan-points-overlay.webp
│       ├── footer/              # sunset-birds.jpg, inversion-coast.webp
│       ├── gallery/             # 01-coast-mangroves.jpg .. 05-masterplan-strip.jpg
│       └── cotizador/           # masterplan-reference.jpg
├── reference/
│   └── solh-nextjs.zip          # Copia intacta de la exportación de Framer
└── src/
    ├── app/
    │   ├── layout.tsx           # RootLayout (Poppins, Inter, MotionProvider, GrainOverlay, skip-link, metadataBase)
    │   ├── globals.css          # Tokens CSS, @theme Tailwind 4, Lenis CSS, CSS animations
    │   ├── icon.png             # Favicon oficial App Router
    │   ├── page.tsx             # Ruta `/` (Landing principal completa + #mapa)
    │   ├── cotizador/page.tsx   # Ruta `/cotizador` (vista estática preparada para IRIS)
    │   ├── galeria/page.tsx     # Ruta `/galeria` (5 fotos originales + Lightbox)
    │   ├── inversion/page.tsx   # Ruta `/inversion` (+ redirect permanente desde /inversi%C3%B3n)
    │   ├── contacto/page.tsx    # Ruta `/contacto` (info + Google Maps + formulario visual)
    │   ├── sitemap.ts           # Sitemap XML automático
    │   └── robots.ts            # Robots.txt automático
    ├── components/
    │   ├── animations/          # Primitivos Motion + Lenis (Etapa 3)
    │   ├── ui/                  # Logos SVG, íconos Phosphor, AnimatedButton, tarjetas atómicas
    │   ├── layout/              # Header, MobileMenu, NavLink, Footer, CtaBanner, FloatingWhatsApp, GrainOverlay
    │   └── sections/            # HomeHero, HomeIntroKpiSection, HomeVideoCardsSection, HomeLocationIntroSection, YucatanMapSection, HomeAmenitiesSection, InversionHeroSection, InversionUseCasesSection, ContactHeroSection, ContactFormSection, GalleryLightbox, CotizadorPreview, ContactFormUI
    ├── hooks/                   # useMediaQuery, useSolhaBreakpoint, useHeaderTheme
    ├── lib/                     # tokens.ts, assets.ts, navigation.ts
    └── types/                   # integrations.ts (contratos IRIS y Resend)
```

---

## 2. Responsabilidad de Cada Componente

### 2.1. Capa Global y Layout (`src/components/layout/`)
| Componente | Tipo | Responsabilidad |
|---|---|---|
| `GrainOverlay` | Server | Overlay fijo `inset-0 z-10 pointer-events-none` con tile `noise-grain.gif` (`opacity: 0.05`). Montado globalmente en `RootLayout`. |
| `FloatingWhatsApp` | Server | Botón flotante circular `64×64` (`#E3E3CC` / `#203F56`, `z-4`) hacia `walink.co/5mk5ce`. Ocultable vía `visible={false}` en `/contacto`. |
| `Header` | Client | Header fijo (`top: 12px`, `z-8`) con las **4 variantes exactas de Framer** (`Desktop`, `Desktop Sepia`, `Phone`, `Phone Sepia`) reactivas al scroll vía `useHeaderTheme`. |
| `NavLink` | Client | Enlace de navegación que detecta ruta activa (`usePathname`) y desplaza suavemente con `scrollToAnchor` cuando se hace clic en `/#mapa` estando en `/`. |
| `MobileMenu` | Client | Popover flotante derecho (`224px`, `top: 85px`, `rounded-popover`, sombra suave) con `AnimatePresence`, cierre por `Escape`, clic fuera y al navegar a rutas o anclas. |
| `CtaBanner` | Server | Banner fotográfico pre-footer con 2 variantes (`sunset` y `inversion`) y botón unificado `"Cotizar ahora"` → `/cotizador`. |
| `Footer` | Server | Envuelve `FooterCurtain` + `CtaBanner` opcional (`variant="sunset" \| "inversion" \| "minimal"`) + bloque oscuro `#121212` con `IndomoLogo`, contacto (`ventas@indomo.com`, `Benito Juárez`), Facebook/Instagram y barra legal (`Términos y condiciones`). |

### 2.2. Primitivos Visuales y Tarjetas (`src/components/ui/`)
| Componente | Tipo | Responsabilidad |
|---|---|---|
| `SolhaLogo` | Server | Vector SVG exacto `SOLHÁ RESIDENCIAL` (`0 0 145 53`) con `fill="currentColor"` para alternar instantáneamente entre `#203F56` y `#FCFCF2`. |
| `IndomoLogo` | Server | Vector SVG exacto `INDOMO DESARROLLOS` (`0 0 188.922 42.022`) con sus 4 barras corporativas exclusivas del footer. |
| `Icons` | Server | Biblioteca exacta de los SVGs de SOLHÁ: `StarburstIcon`, 9 íconos Phosphor `48×48` (`AmenityIcon`), 3 íconos de contacto `24×24`, `WhatsAppIcon`, `FacebookIcon`, `InstagramIcon`, `HamburgerIcon`, `CloseIcon`. |
| `AnimatedButton` | Server | Envuelve `RollingTextButton` (Etapa 3) inyectando `StarburstIcon` por defecto para todos los CTA de marca (`navy` / `arena`). |
| `KpiCard` | Server | Tarjeta hairline `#417196` que compone `CountUp` (Etapa 3) con etiqueta `#83BBE6` y unidad blanca. |
| `PolaroidVideoCard` | Client | Envuelve `ScrollTiltCard` (Etapa 3) con marco polaroid blanco `#FFFFFF`, `<video autoPlay loop muted playsInline>` + poster local y textos centrados. |
| `AmenityCard` | Server | Envuelve `Reveal` (`.rv-1`) con borde `#E3E3CC`, `AmenityIcon` `48×48`, línea superior `#6B6B57` y título bold `#203F56`. Compartida entre `#features` (`/`) y `/inversion`. |

### 2.3. Secciones y Módulos Específicos (`src/components/sections/`)
| Componente | Tipo | Responsabilidad |
|---|---|---|
| `HomeHero` | Server | Split 50/50 de `/` (`100vh` en `>= 810px`, apilado en `<= 809.98px`) con `AnimatedButton`, `ScrollIndicator` y foto local `home-coast.png` dentro de `Parallax` (`-15%`). |
| `YucatanMapSection` | Server | Sección `#mapa` (`id="mapa"`, `scroll-margin-top: 180px`) sobre `#203F56` que monta `MapRoadReveal` (4 capas ilustradas, no interactivo). |
| `GalleryLightbox` | Client | Grid fotográfico (`3 cols` `>= 810px` / `2 cols` `<= 809.98px`) + Lightbox modal centrado (`AnimatePresence`), cierre con `Escape` o backdrop y pausa/reanudación de Lenis. |
| `CotizadorPreview` | Server | Réplica visual estática de `/cotizador` con sidebar desktop + `masterplan-reference.jpg` + rótulo `"Selecciona una zona para cotizar"`, sin iframe de Beskar Studio y preparado para recibir `irisAdapterSlot`. |
| `ContactFormUI` | Client | Réplica visual fiel del formulario `#form` de `/contacto` (4 campos exactos + botón `Enviar`), sin envío activo ni simulaciones, listo para inyectar el adaptador de Resend. |

---

## 3. Jerarquía y Dependencias entre Capas

```mermaid
flowchart TD
    RootLayout["RootLayout (Server)"] --> MotionProvider["MotionProvider (Client)"]
    MotionProvider --> GrainOverlay["GrainOverlay (Server)"]
    MotionProvider --> PageShell["Página (Server — Etapa 5)"]

    PageShell --> Header["Header (Client)"]
    PageShell --> PageSections["Secciones (Server / Client)"]
    PageShell --> Footer["Footer (Server)"]
    PageShell --> FloatingWhatsApp["FloatingWhatsApp (Server)"]

    Header --> NavLink["NavLink (Client)"]
    Header --> MobileMenu["MobileMenu (Client)"]
    Header --> AnimatedButton["AnimatedButton (Server)"]
    Header --> SolhaLogo["SolhaLogo (Server)"]

    PageSections --> HomeHero["HomeHero (Server)"]
    PageSections --> KpiCard["KpiCard (Server)"]
    PageSections --> PolaroidVideoCard["PolaroidVideoCard (Client)"]
    PageSections --> YucatanMapSection["YucatanMapSection (Server)"]
    PageSections --> AmenityCard["AmenityCard (Server)"]
    PageSections --> GalleryLightbox["GalleryLightbox (Client)"]
    PageSections --> CotizadorPreview["CotizadorPreview (Server)"]
    PageSections --> ContactFormUI["ContactFormUI (Client)"]

    Footer --> FooterCurtain["FooterCurtain (Client)"]
    Footer --> CtaBanner["CtaBanner (Server)"]
    Footer --> IndomoLogo["IndomoLogo (Server)"]

    HomeHero --> Parallax["Parallax (Client)"]
    KpiCard --> CountUp["CountUp (Client)"]
    PolaroidVideoCard --> ScrollTiltCard["ScrollTiltCard (Client)"]
    YucatanMapSection --> MapRoadReveal["MapRoadReveal (Client)"]
    AmenityCard --> Reveal["Reveal (Client)"]
    AnimatedButton --> RollingTextButton["RollingTextButton (CSS puro)"]
```

### Reglas de Dependencia Unidireccional
1. `lib/` y `types/` no importan nada de `components/` ni `hooks/`.
2. `hooks/` importa únicamente de `lib/` (tokens/breakpoints).
3. `components/animations/` importa únicamente de `lib/` y `hooks/`.
4. `components/ui/` importa de `components/animations/` y `lib/`.
5. `components/layout/` y `components/sections/` componen `components/ui/`, `components/animations/`, `hooks/`, `lib/` y `types/`.
6. Ningún componente duplica lógica de animación de Etapa 3 ni estilos ya declarados en `globals.css`.

---

## 4. Estrategia Server vs. Client Components

- **Server Components por defecto (13 componentes):** `RootLayout`, `GrainOverlay`, `FloatingWhatsApp`, `CtaBanner`, `Footer`, `SolhaLogo`, `IndomoLogo`, `Icons`, `AnimatedButton`, `KpiCard`, `AmenityCard`, `HomeHero`, `YucatanMapSection`, `CotizadorPreview`, más los wrappers CSS puros `StickyHeroCurtain`, `StickySplitColumn`, `RollingTextButton` y `ScrollIndicator`.
- **Client Components solo en fronteras interactivas o de scroll (13 componentes):**
  - Estado interactivo de UI: `Header`, `NavLink`, `MobileMenu`, `GalleryLightbox`, `ContactFormUI`.
  - Hooks de scroll/animación Motion y Lenis: `MotionProvider`, `SmoothScroll`, `Parallax`, `CountUp`, `Reveal`, `ScrollTiltCard`, `MapRoadReveal`, `FooterCurtain`, `PolaroidVideoCard`.
- **Beneficio:** El HTML inicial, los textos editoriales, las imágenes prioritarias y los logotipos SVG llegan renderizados desde el servidor, minimizando el bundle JS hidratado en el cliente.

### Configuración por página prevista para Etapa 5
| Ruta | `Header` props | `Footer` variant | `FloatingWhatsApp` |
|---|---|---|---|
| `/` | `defaultTheme="light"`, `dynamicScrollTheme={true}` | `"sunset"` | `visible={true}` |
| `/cotizador` | `defaultTheme="light"`, `phoneDefaultTheme="dark"`, `dynamicScrollTheme={false}` | `"sunset"` | `visible={true}` |
| `/galeria` | `defaultTheme="light"`, `phoneDefaultTheme="dark"`, `dynamicScrollTheme={false}` | `"sunset"` | `visible={true}` |
| `/inversion` | `defaultTheme="dark"`, `phoneDefaultTheme="light"`, `dynamicScrollTheme={true}` | `"inversion"` | `visible={true}` |
| `/contacto` | `defaultTheme="light"`, `dynamicScrollTheme={true}` | `"minimal"` | **`visible={false}`** |

---

## 5. Preparación para Integraciones Futuras (IRIS y Resend)

### Cotizador → IRIS
- `CotizadorPreview` recibe `CotizadorContainerProps` (`mode?: "static-preview" | "iris"`, `irisAdapterSlot?: ReactNode`).
- En la Etapa 5 la página `/cotizador` renderizará `<CotizadorPreview />` en modo estático sin iframe de Beskar Studio ni cálculos simulados.
- Cuando la integración con **IRIS** esté lista, bastará crear `src/components/cotizador/IrisCotizadorAdapter.tsx` y pasarlo vía `mode="iris" irisAdapterSlot={<IrisCotizadorAdapter />}` sin tocar el layout ni los estilos de la página.

### Formulario de Contacto → Resend (+ Correo de Confirmación)
- `ContactFormUI` recibe opcionalmente `emailService?: ContactEmailServiceContract` y `deliveryOptions?: ContactEmailDeliveryOptions` (`recipientAddress`, `sendConfirmationEmail`).
- Mientras `emailService` sea `undefined`, `handleSubmit` bloquea el envío sin llamadas de red y sin mostrar mensajes de confirmación falsos.
- Al activar **Resend**, bastará implementar un Route Handler (p. ej. `src/app/api/contact/route.ts`) con las credenciales oficiales de producción e inyectar el adaptador en `ContactFormUI` sin modificar los campos, validaciones HTML5 ni el diseño del formulario.
