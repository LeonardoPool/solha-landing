import { SOLHA_IMAGES } from "@/lib/assets";

/**
 * Overlay global de textura/grano sutil (`opacity: 0.05`, tile `200×200px`, `z-index: 10`).
 * No intercepta clics ni scroll (`pointer-events-none`).
 */
export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[var(--z-grain)] overflow-hidden"
    >
      <div
        className="h-full w-full"
        style={{
          backgroundImage: `url("${SOLHA_IMAGES.brand.noiseGrain}")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
          opacity: "var(--opacity-grain)",
        }}
      />
    </div>
  );
}
