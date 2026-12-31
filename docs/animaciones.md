# Sistema de Animaciones — SOLHÁ Residencial

**Etapa:** 3 — Sistema de Animaciones  
**Última actualización:** 2026-12-30  
**Referencias:** [docs/auditoria-solha.md](auditoria-solha.md), [docs/design-system.md](design-system.md), sitio original de Framer (`https://understanding-remember-262170.framer.app/`).  
**Stack de movimiento:** `motion` (`15.0.4`, `motion/react`) + `lenis` (`1.3.32`) + animaciones CSS puras donde no se requiere JavaScript.

---

## 1. Principios de Arquitectura y Rendimiento

1. **Un solo loop `requestAnimationFrame`:** `SmoothScroll` ejecuta `lenis.raf(timestamp)` dentro de `frame.update` de Motion (`autoRaf: false`), evitando desfase entre el desplazamiento suave de Lenis y los hooks `useScroll` / `useTransform` de Motion.
2. **Solo propiedades compuestas en GPU:** Todas las transiciones operan sobre `transform` (`translate3d`, `scale`, `rotate`) y `opacity`, evitando reflows, repaints y layout shifts (CLS = 0).
3. **Cero JavaScript innecesario:** Los efectos de cortina sticky (`StickyHeroCurtain`), columna sticky (`StickySplitColumn`), roll-up vertical de botones (`RollingTextButton`) y rebote del indicador de scroll (`ScrollIndicator`) se resuelven con CSS puro.
4. **Cero re-renders por frame:** `CountUp` escribe directamente en `spanRef.current.textContent` mediante `animate()`, y `useHeaderTheme` solo llama `setState` cuando el contraste real cambia de `"light"` a `"dark"` o viceversa.
5. **Accesibilidad global (`prefers-reduced-motion`):** `MotionProvider` aplica `<MotionConfig reducedMotion="user">`, `SmoothScroll` desactiva Lenis y cae a scroll nativo instantáneo, y cada primitivo renderiza directamente su estado final accesible (números KPI finales, carreteras del mapa reveladas a `scale(5)`, tarjetas sin rotación y botones sin desplazamiento).
6. **Seguridad móvil (`<= 809.98px`):** En breakpoint Phone se desactivan el sticky del Hero, el parallax de imagen, la inclinación de Polaroids, la columna sticky de `#features` y el desplazamiento cortina del Footer para garantizar un scroll táctil natural sin bloqueos ni recortes.

---

## 2. Catálogo Completo de Animaciones (A – I)

| Código | Animación | Elemento al que se aplica | Disparador | Duración | Easing / Curva | Valores Iniciales → Finales | Comportamiento Responsive | Componente / Hook Responsable |
|---|---|---|---|---|---|---|---|---|
| **A.1** | **Smooth Scroll Global** | Documento raíz (`window`) | Rueda de ratón / scroll programático | Continuo (`lerp: 0.1`) | Interpolación Lenis (`intensity: 7` equiv.) | Posición scroll nativa suavizada (sincronizada con `frame.update`) | Activo en rueda/desktop; tacto nativo fluido en móvil; desactivado en `prefers-reduced-motion` | [SmoothScroll.tsx](../src/components/animations/SmoothScroll.tsx), [MotionProvider.tsx](../src/components/animations/MotionProvider.tsx) |
| **A.2** | **Navegación por Anclas** | `#mapa` (`scroll-margin-top: 180px`), `#form` (`scroll-margin-top: 96px`) | Carga con `#hash`, cambio de ruta o clic en `Ubicación` / `Enviar Mensaje` | Suave Lenis (o instantáneo en reduced motion) | Curva Lenis | Desplaza hasta `element.top - scrollMarginTop` sin solape con el Header fijo | Respeta `scroll-margin-top` en Desktop, Tablet y Phone | `useSmoothScroll().scrollToAnchor` en [SmoothScroll.tsx](../src/components/animations/SmoothScroll.tsx) |
| **B.1** | **Hero Sticky + Cortina (`On top`)** | Hero de `/`, `/inversion`, `/contacto` + bloque siguiente `On top` | Scroll vertical sobre el Hero (`0 → 100vh`) | Ligado al scroll (CSS puro) | Lineal 1:1 con scroll | Hero fijo en `sticky top-0 (z-1)` mientras `On top (z-2)` sube por encima | Activo en `>= 810px` (`tablet:`/`desktop:`); flujo vertical normal en `<= 809.98px` | [StickyHeroCurtain.tsx](../src/components/animations/StickyHeroCurtain.tsx) |
| **B.2** | **Parallax de Imagen Hero** | Fotografía derecha del Hero (`/`, `/inversion`) | Scroll `start start` → `end start` | Ligado al scroll (`useScroll`) | Lineal (`useTransform`) | `translateY(0%)` → `translateY(-15%)` | Activo en `>= 810px`; estático (`0%`) en `<= 809.98px` y `prefers-reduced-motion` | [Parallax.tsx](../src/components/animations/Parallax.tsx) |
| **B.3** | **Indicador Scroll Down** | Cápsula `40×60px` esquina inferior derecha del Hero | Bucle continuo al montar | `1800ms` infinito | `cubic-bezier(0.44, 0, 0.15, 1)` | Punto interior: `y: 0, scale: 1, opacity: 1` → `y: 22px, scale: 0.85, opacity: 0.35` → inicio | Visible en `>= 810px`; oculto en `<= 809.98px`; pausado en `prefers-reduced-motion` | [ScrollIndicator.tsx](../src/components/animations/ScrollIndicator.tsx) + `globals.css` |
| **C.1** | **Cambio de Variante del Header** | Header fijo (`top: 12px`, `z-8`) — logo SOLHÁ y estilo móvil | Cruce de secciones `[data-header-theme="light" \| "dark"]` bajo `y = 44px` | Transición de color/opacidad CSS | Smooth ease | `"light"` (logo `#203F56`) ↔ `"dark"` / *Sepia* (logo `#FCFCF2`) | Aplica tanto a `Desktop`/`Desktop Sepia` como a `Phone`/`Phone Sepia` | [useHeaderTheme.ts](../src/hooks/useHeaderTheme.ts) |
| **D.1** | **Contadores KPI (`CountUp`)** | 4 cifras KPI en `/` (`350 m²`, `$550 m²`, `10%`, `$2,500 MXN`) | Entrada en viewport (`useInView`, `once: true`, `amount: 0.3`) | `1400ms` (`1.4s`) | `[0.44, 0, 0.15, 1]` | `0 → 350`, `$328 → $550`, `0% → 10%`, `$2,425 → $2,500` (nunca se reinicia al salir) | Activo en todos los viewports; valor final inmediato en `prefers-reduced-motion` | [CountUp.tsx](../src/components/animations/CountUp.tsx) |
| **E.1** | **Enderezamiento Polaroid Video** | Las 3 tarjetas de video (`Vive plenamente`, `Maravíllate`, `Pasea por las playas`) | Scroll `start end` → `center center` | Ligado al scroll (`useScroll`) | Lineal (`useTransform`) | Izq `-10° → 0°`, Centro `-5° → 0°`, Der `+7° → 0°` | Activo en `>= 810px`; `0°` recto en `<= 809.98px` y `prefers-reduced-motion` | [ScrollTiltCard.tsx](../src/components/animations/ScrollTiltCard.tsx) |
| **F.1** | **Revelado Radial de Carreteras (`#mapa`)** | Composición ilustrada 4 capas de Yucatán (`1151×530`) | Scroll `start end` → `end start` (progreso `0.05 → 0.75`) | Ligado al scroll (`useScroll`) | Lineal (`useTransform`) | Óvalo `#52B7FF` sobre Dzidzantún (`left: 40.92%`, `w: 59.08%`) bajo `mask-image`: `scale(0)` → `scale(5)` | Escala proporcionalmente (`aspect-[1151/530]`) en todas las resoluciones; `scale(5)` directo en `prefers-reduced-motion` | [MapRoadReveal.tsx](../src/components/animations/MapRoadReveal.tsx) |
| **G.1** | **Entrada de Tarjetas de Amenidades / Usos** | 6 tarjetas en `#features` (`/`) y 4 tarjetas en `/inversion` | Entrada en viewport (`once: true`, `margin: "0px 0px -8% 0px"`) | `1138ms` (`1.138s`) | `[0.44, 0, 0.15, 1]` | `opacity: 0, scale: 0.8, y: 98px` → `opacity: 1, scale: 1, y: 0` (fiel a `.rv-1`) | Activo en todos los viewports; instantáneo en `prefers-reduced-motion` | [Reveal.tsx](../src/components/animations/Reveal.tsx) |
| **G.2** | **Columna Izquierda Sticky (`#features`)** | Caja intro `"Cerca de todo lo que te importa"` | Scroll a lo largo del grid 2×3 derecho | Ligado al scroll (CSS puro) | Lineal | `position: sticky; top: 0; align-self: start` | Activo en `>= 810px`; pasa a flujo `relative` en `<= 809.98px` | [StickySplitColumn.tsx](../src/components/animations/StickySplitColumn.tsx) |
| **H.1** | **Botón CTA Roll-Up Vertical (`32px`)** | Botones `Variant 1` (navy `#203F57`) y `Variant 2` (arena `#E3E3CC`) con texto + ícono starburst | `:hover` y `:focus-visible` (`:active` aplica `scale(0.98)`) | `260ms` (CSS puro) | `cubic-bezier(0.44, 0, 0.15, 1)` | Pista vertical duplicada: `translate3d(0, 0, 0)` → `translate3d(0, -32px, 0)` | Consistente en todos los viewports; sin desplazamiento en `prefers-reduced-motion` | [RollingTextButton.tsx](../src/components/animations/RollingTextButton.tsx) + `globals.css` |
| **I.1** | **Aparición Tipo Cortina del Footer** | Bloque inferior Banner CTA + Footer INDOMO (`.rv-7`) | Scroll `start end` → `end end` | Ligado al scroll (`useScroll`) | Lineal (`useTransform`) | `translateY(-140px)` → `translateY(0px)` dentro de `overflow-clip` | Activo en `>= 810px`; `y: 0` estático en `<= 809.98px` y `prefers-reduced-motion` | [FooterCurtain.tsx](../src/components/animations/FooterCurtain.tsx) |

---

## 3. Detalles de Integración Lenis + Next.js App Router + Motion

- **Por qué no hay conflicto con `scroll-behavior: smooth`:** `src/app/globals.css` incluye `.lenis.lenis-smooth { scroll-behavior: auto !important; }`. Mientras Lenis está activo, el navegador no aplica doble suavizado nativo; si Lenis se desactiva (por `prefers-reduced-motion` o SSR), los anclas funcionan con comportamiento nativo accesible.
- **Control en modales (Lightbox / Menú móvil):** Cualquier modal de Etapas 4 y 5 puede invocar `const { pause, resume } = useSmoothScroll()` para congelar Lenis mientras el overlay esté abierto y reanudarlo al cerrar sin perder posición.
- **Evaluación de `ScrollProgress`:** En el sitio original de Framer **no existe** una barra visual de progreso de scroll; por lo tanto, siguiendo la regla de fidelidad y las instrucciones de Etapa 3 (*"`ScrollProgress`, únicamente si corresponde al comportamiento original"*), **no se implementa** ningún indicador visual de progreso artificial.

---

## 4. Mapa de Exportaciones (`src/components/animations` y `src/hooks`)

- **`src/components/animations/index.ts`:**
  - `MotionProvider`, `SmoothScroll`, `useSmoothScroll`
  - `StickyHeroCurtain`, `Parallax`, `ScrollIndicator`
  - `CountUp`, `ScrollTiltCard`, `MapRoadReveal`
  - `Reveal`, `StickySplitColumn`, `RollingTextButton`, `FooterCurtain`
- **`src/hooks/index.ts`:**
  - `useMediaQuery`, `useSolhaBreakpoint`, `useHeaderTheme`
