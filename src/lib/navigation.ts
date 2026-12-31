import { SOLHA_LINKS } from "./assets";

export interface NavItem {
  label: string;
  href: string;
  isAnchor?: boolean;
}

export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  { label: "Inicio", href: SOLHA_LINKS.routes.home },
  { label: "Cotizador", href: SOLHA_LINKS.routes.cotizador },
  { label: "Ubicación", href: SOLHA_LINKS.routes.mapa, isAnchor: true },
  { label: "Galería", href: SOLHA_LINKS.routes.galeria },
  { label: "Inversión", href: SOLHA_LINKS.routes.inversion },
] as const;

export const CTA_NAV_ITEM = {
  label: "Contáctanos",
  href: SOLHA_LINKS.routes.contacto,
} as const;
