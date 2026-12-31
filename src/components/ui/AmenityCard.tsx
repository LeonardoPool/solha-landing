import { Reveal } from "@/components/animations";
import { AmenityIcon, type SolhaAmenityIconName } from "./Icons";

export interface AmenityCardProps {
  icon: SolhaAmenityIconName;
  eyebrow: string;
  title: string;
  delay?: number;
  className?: string;
}

/**
 * Tarjeta reutilizable de amenidad/cercanía (`#features` en `/` y usos del terreno en `/inversion`).
 * Reutiliza `Reveal` (preset `.rv-1`) de la Etapa 3 y los íconos Phosphor exactos `48×48`.
 */
export function AmenityCard({
  icon,
  eyebrow,
  title,
  delay = 0,
  className = "",
}: AmenityCardProps) {
  return (
    <Reveal preset="amenity" delay={delay} className="h-full">
      <article
        className={`flex h-full min-h-[157px] tablet:min-h-[196px] flex-col items-center justify-center gap-4 rounded-card border border-solha-arena-warm bg-transparent p-4 tablet:p-5 text-center ${className}`.trim()}
      >
        <AmenityIcon name={icon} className="h-12 w-12 text-solha-navy" />
        <div className="flex flex-col items-center gap-0.5">
          <p className="solha-body text-solha-olive">{eyebrow}</p>
          <p className="solha-amenity-title text-solha-navy">
            <strong>{title}</strong>
          </p>
        </div>
      </article>
    </Reveal>
  );
}
