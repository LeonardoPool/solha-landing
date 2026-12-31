import { AmenityCard, type SolhaAmenityIconName } from "@/components/ui";

interface UseCaseItem {
  icon: SolhaAmenityIconName;
  eyebrow: string;
  title: string;
}

const USE_CASES: readonly UseCaseItem[] = [
  {
    icon: "swim",
    eyebrow: "Construir una casa",
    title: "Cerca del mar",
  },
  {
    icon: "house",
    eyebrow: "Desarrollar una propiedad para",
    title: "Rentas vacacionales",
  },
  {
    icon: "money",
    eyebrow: "Conservarlo como inversión",
    title: "A mediano plazo para reventa",
  },
  {
    icon: "airplane",
    eyebrow: "Participar en el crecimiento",
    title: "De una zona con potencial turístico y residencial",
  },
] as const;

/**
 * Sección 2 de `/inversion`: Usos del terreno + grid 2×2 con los 4 íconos Phosphor distintos.
 */
export function InversionUseCasesSection() {
  return (
    <section
      id="ontop"
      data-header-theme="light"
      className="flex w-full flex-col items-center bg-solha-arena px-5 py-20 tablet:px-[30px] tablet:py-[140px]"
    >
      <div className="mx-auto flex w-full max-w-[1380px] flex-col items-center gap-12">
        <div className="flex max-w-[828px] flex-col items-center gap-5 text-center">
          <h2 className="solha-h1 text-solha-navy">
            Un espacio para disfrutar hoy y hacer crecer tu patrimonio mañana
          </h2>
          <p className="solha-body text-solha-navy">
            Además de ser una inversión con alta plusvalía, Solhá te permite
            disfrutar del entorno y proyectar diferentes usos para tu terreno:
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 tablet:grid-cols-2 tablet:gap-5">
          {USE_CASES.map((item, idx) => (
            <AmenityCard
              key={item.title}
              icon={item.icon}
              eyebrow={item.eyebrow}
              title={item.title}
              delay={idx * 0.06}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
