import { SOLHA_LINKS } from "@/lib/assets";
import { WhatsAppIcon } from "@/components/ui";

interface FloatingWhatsAppProps {
  /** En /contacto el FAB se oculta fielmente al original de Framer */
  visible?: boolean;
}

/**
 * Botón flotante de WhatsApp (64×64px, radio 99px, fondo `#E3E3CC`, ícono `#203F56`, z-4).
 */
export function FloatingWhatsApp({ visible = true }: FloatingWhatsAppProps) {
  if (!visible) return null;

  return (
    <a
      href={SOLHA_LINKS.external.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed right-5 bottom-5 z-[var(--z-fab-whatsapp)] flex h-16 w-16 items-center justify-center rounded-full bg-solha-arena-warm p-3 text-solha-navy transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solha-navy active:scale-95"
    >
      <WhatsAppIcon className="h-10 w-10" />
    </a>
  );
}
