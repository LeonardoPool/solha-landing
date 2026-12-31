"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useSmoothScroll } from "@/components/animations";

export interface GalleryImageItem {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

interface GalleryLightboxProps {
  images: readonly GalleryImageItem[];
}

/**
 * Grid fotográfico y Lightbox de `/galeria` fieles a Framer:
 * - Desktop/Tablet (`>= 810px`): 3 columnas (`3 + 2`).
 * - Phone (`<= 809.98px`): 2 columnas (`2 + 2 + 1`).
 * - Clic abre Lightbox modal centrado en su relación de aspecto natural sobre fondo oscuro.
 * - Cierra con tecla `Escape` o clic fuera de la imagen (pausa y reanuda Lenis).
 */
export function GalleryLightbox({ images }: GalleryLightboxProps) {
  const [selected, setSelected] = useState<GalleryImageItem | null>(null);
  const { pause, resume } = useSmoothScroll();

  const closeLightbox = useCallback(() => {
    setSelected(null);
    resume();
  }, [resume]);

  const openLightbox = useCallback(
    (item: GalleryImageItem) => {
      setSelected(item);
      pause();
    },
    [pause]
  );

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected, closeLightbox]);

  return (
    <>
      <div
        id="fotos"
        className="mx-auto grid w-full max-w-[1200px] grid-cols-2 gap-4 tablet:grid-cols-3 tablet:gap-6"
      >
        {images.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openLightbox(item)}
            aria-label={`Ampliar imagen: ${item.alt}`}
            className="group relative aspect-[4/5] tablet:aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-gallery bg-solha-arena-warm/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solha-navy"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 809px) 46vw, 380px"
              className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[var(--z-overlay-modal)] flex cursor-zoom-out items-center justify-center bg-black/75 p-4 tablet:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.44, 0, 0.15, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[88vh] max-w-[92vw] cursor-default overflow-hidden rounded-gallery"
            >
              <Image
                src={selected.src}
                alt={selected.alt}
                width={selected.width}
                height={selected.height}
                sizes="92vw"
                className="max-h-[88vh] w-auto max-w-full rounded-gallery object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
