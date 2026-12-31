"use client";

import { ScrollTiltCard } from "@/components/animations";

export interface PolaroidVideoCardProps {
  title: string;
  subtitle: string;
  videoSrc: string;
  posterSrc: string;
  /** Ángulo inicial en grados antes del enderezamiento por scroll (-10, -5, +7) */
  initialRotate: number;
  className?: string;
}

/**
 * Tarjeta Polaroid blanca con video en bucle silencioso y enderezamiento ligado al scroll.
 * Respeta las proporciones originales (`padding: 10px 10px 20px`, `border-radius: 4px`).
 */
export function PolaroidVideoCard({
  title,
  subtitle,
  videoSrc,
  posterSrc,
  initialRotate,
  className = "",
}: PolaroidVideoCardProps) {
  return (
    <ScrollTiltCard initialRotate={initialRotate} className={className}>
      <article className="flex w-full flex-col items-center gap-5 rounded-card bg-solha-white px-[10px] pt-[10px] pb-5">
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[2px] bg-solha-navy/10">
          <video
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col items-center gap-1.5 px-2 text-center">
          <h3 className="solha-card-title text-solha-navy">{title}</h3>
          <p className="font-sans text-[16px] leading-[19.2px] font-normal text-solha-olive">
            {subtitle}
          </p>
        </div>
      </article>
    </ScrollTiltCard>
  );
}
