"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SOLHA_IMAGES } from "@/lib/assets";
import { SOLHA_MOTION } from "@/lib/tokens";

interface MapRoadRevealProps {
  className?: string;
}

/**
 * Composición ilustrada de 4 capas de `#mapa` con revelado radial de carreteras.
 *
 * Capas fieles al original de Framer (1151×530 en Desktop 1440px, relación 1151/530):
 * 1. Mapa base de la costa norte de Yucatán (`yucatan-base.webp`).
 * 2. Capa de referencia vial oculta (`opacity: 0`).
 * 3. Máscara CSS (`mask-image: yucatan-roads-mask.png`) sobre un óvalo celeste `#52B7FF`
 *    centrado sobre Dzidzantún (`left: 40.92%`, `width: 59.08%`, `height: 100%`)
 *    cuya escala avanza de `0` a `5` durante el scroll.
 * 4. Overlay superior de puntos, nombres de localidades y pin Solhá (`yucatan-points-overlay.webp`).
 *
 * Se mantiene estrictamente como composición ilustrada (NO mapa interactivo).
 */
export function MapRoadReveal({ className }: MapRoadRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const [minScale, maxScale] = SOLHA_MOTION.mapPulseScaleRange;
  // Alcanza escala completa antes de salir del viewport, replicando el rango observado (y=2200..3536)
  const pulseScale = useTransform(
    scrollYProgress,
    [0.05, 0.75],
    [minScale, maxScale]
  );

  const maskUrl = `url("${SOLHA_IMAGES.map.roadsMask}")`;

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto w-full max-w-[1151px] aspect-[1151/530] overflow-hidden rounded-[2px] ${className ?? ""}`.trim()}
      aria-label="Mapa ilustrado de ubicación de Solhá en Dzidzantún, Yucatán y conexión carretera con Mérida, Progreso, Telchac Puerto, San Crisanto y Dzilam de Bravo"
      role="img"
    >
      {/* Capa 1: Mapa base ilustrado */}
      <Image
        src={SOLHA_IMAGES.map.base}
        alt=""
        fill
        sizes="(max-width: 809px) 92vw, (max-width: 1199px) 85vw, 1151px"
        className="object-cover select-none pointer-events-none"
        priority={false}
      />

      {/* Capa 2: Trazado de carreteras enmascarado con expansión radial desde Dzidzantún */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{
          maskImage: maskUrl,
          WebkitMaskImage: maskUrl,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
      >
        <motion.div
          className="absolute top-0 h-full rounded-[265px] bg-solha-map-road will-change-transform"
          style={{
            left: "40.92%",
            width: "59.08%",
            transformOrigin: "50% 50%",
            scale: prefersReducedMotion ? maxScale : pulseScale,
          }}
        />
      </div>

      {/* Capa 3: Puntos de ciudades, etiquetas y pin corporativo Solhá en Dzidzantún */}
      <Image
        src={SOLHA_IMAGES.map.pointsOverlay}
        alt=""
        fill
        sizes="(max-width: 809px) 92vw, (max-width: 1199px) 85vw, 1151px"
        className="object-cover select-none pointer-events-none"
        priority={false}
      />
    </div>
  );
}
