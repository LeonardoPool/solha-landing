interface IconProps {
  className?: string;
}

/**
 * Ícono starburst / palma de 8 rayos de los botones CTA de SOLHÁ
 * (vector exacto extraído de Framer, viewBox 0 0 16.038 21.718).
 */
export function StarburstIcon({ className = "h-[22px] w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16.038 21.718"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 8.055 0 L 8.055 21.718 Z M 8.055 0 L 8 15.5 Z M 8.031 7.87 L 2.913 13.936 Z M 8.055 7.87 L 13.163 13.924 Z M 8.031 7.87 L 0 7.87 Z M 8.055 7.87 L 16.038 7.87 Z M 8.031 7.87 L 2.861 1.847 Z M 8.055 7.87 L 13.186 1.89 Z"
        stroke="currentColor"
        strokeLinecap="square"
        strokeMiterlimit="1.5"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/** Phosphor SunHorizon (#3555290233) — Intro sticky `#features` en `/` */
export function SunHorizonIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M22.5 15H1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19.5 18.75H4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.188 15A6 6 0 0 1 17.813 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.5 3.75L8.25 5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.25 9L3.75 9.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21.75 9L20.25 9.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.5 3.75L15.75 5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phosphor Sun (#2712027116) — Chabihau, Santa Clara, Puerto Progreso */
export function SunIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 3.75V1.5M6 6L4.5 4.5M6 18L4.5 19.5M18 6L19.5 4.5M18 18L19.5 19.5M3.75 12H1.5M12 20.25V22.5M20.25 12H22.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phosphor Handbag/Tote (#1283323699) — Plaza La Isla */
export function HandbagIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M19.656 6.75H4.343a.75.75 0 0 0-.75.663L2.257 18.663a.75.75 0 0 0 .75.837h17.985a.75.75 0 0 0 .75-.837L20.406 7.413a.75.75 0 0 0-.75-.663Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.25 9.75V6a3.75 3.75 0 1 1 7.5 0v3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phosphor Stool (#2661577249) — Museo del Mundo Maya */
export function StoolIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="3" width="12" height="3.75" rx="0.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.75 6.75L18 21M8.25 6.75L6 21M6.829 15.75H17.171" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phosphor FlipHorizontal (#27913455) — Chichen Itza */
export function FlipHorizontalIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M9.059 3.459A.75.75 0 0 1 10.5 3.75v15a.75.75 0 0 1-.75.75h-6a.75.75 0 0 1-.691-1.042l6-15Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.941 3.459A.75.75 0 0 0 13.5 3.75v15a.75.75 0 0 0 .75.75h6a.75.75 0 0 0 .691-1.042l-6-15Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phosphor PersonSimpleSwim (#1565108718) — Construir una casa cerca del mar */
export function PersonSimpleSwimIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="16.5" cy="6.75" r="2.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.75 18.151c6.75-5.596 9.75 5.294 16.5-.302" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.75 14.401c6.75-5.596 9.75 5.294 16.5-.302" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17.773 15.523 12.386 10.136A7.5 7.5 0 0 0 7.023 7.5H3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.496 12.754 11.148 9.102" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phosphor HouseLine (#1695347308) — Rentas vacacionales */
export function HouseLineIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M1.5 20.25H22.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.25 20.25V14.25H9.75V20.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.75 10.94V20.25M20.25 20.25V10.94" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.25 12.44l9.219-9.22a.75.75 0 0 1 1.062 0l9.219 9.22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phosphor MoneyWavy (#2758010082) — Inversión para reventa */
export function MoneyWavyIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M22.5 17.511c-8.591 4.198-12.409-3.97-21 .227V6.488c8.591-4.197 12.409 3.971 21-.227v11.25Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.5 9v4.5M19.5 10.5V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phosphor AirplaneInFlight (#2328929268) — Potencial turístico y residencial */
export function AirplaneInFlightIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6.75 20.25H20.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 9.75h6a3 3 0 0 1 3 3V15H5.724a3 3 0 0 1-2.873-2.138L1.532 8.466A.75.75 0 0 1 2.25 7.5H3l2.25 2.25h3.46L7.539 6.237A.75.75 0 0 1 8.25 5.25H9l4.5 4.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phosphor EnvelopeSimple (#99690465) — Correo en Footer y /contacto */
export function EnvelopeSimpleIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3 5.25h18V18a.75.75 0 0 1-.75.75H3.75A.75.75 0 0 1 3 18V5.25Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 5.25 12 13.5 3 5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phosphor Phone (#986463349) — Teléfono en Footer y /contacto */
export function PhoneIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M15.412 13.625a1.5 1.5 0 0 1 1.711-.064l4.421 1.981a1.5 1.5 0 0 1 .45 1.778 4.5 4.5 0 0 1-4.494 3.93C9.458 21.25 3.75 15.541 3.75 8.5a4.5 4.5 0 0 1 3.93-4.495 1.5 1.5 0 0 1 1.778.45l1.981 4.425a1.5 1.5 0 0 1-.062 1.706l-2.003 2.382a1.5 1.5 0 0 0-.051 1.733 10.6 10.6 0 0 0 4.008 3.976 1.5 1.5 0 0 0 1.734-.056l.347-.996Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phosphor MapPin (#4159562592) — Ubicación en Footer y /contacto */
export function MapPinIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="9.75" r="3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19.5 9.75c0 6.75-7.5 12-7.5 12s-7.5-5.25-7.5-12a7.5 7.5 0 1 1 15 0Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Ícono WhatsApp trazo limpio (FAB flotante 40×40px) */
export function WhatsAppIcon({ className = "h-10 w-10" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Zm0 0a5 5 0 0 0 5 5m0 0h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Ícono Facebook (Footer 20×20) */
export function FacebookIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Ícono Instagram (Footer 20×20) */
export function InstagramIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.25" cy="6.75" r="0.9" fill="currentColor" />
    </svg>
  );
}

/** Ícono Hamburguesa (Header móvil 48×48) */
export function HamburgerIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Ícono Cerrar (Header móvil abierto) */
export function CloseIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export type SolhaAmenityIconName =
  | "sun"
  | "sun-horizon"
  | "handbag"
  | "stool"
  | "flip-horizontal"
  | "swim"
  | "house"
  | "money"
  | "airplane";

export function AmenityIcon({
  name,
  className = "h-12 w-12",
}: {
  name: SolhaAmenityIconName;
  className?: string;
}) {
  switch (name) {
    case "sun":
      return <SunIcon className={className} />;
    case "sun-horizon":
      return <SunHorizonIcon className={className} />;
    case "handbag":
      return <HandbagIcon className={className} />;
    case "stool":
      return <StoolIcon className={className} />;
    case "flip-horizontal":
      return <FlipHorizontalIcon className={className} />;
    case "swim":
      return <PersonSimpleSwimIcon className={className} />;
    case "house":
      return <HouseLineIcon className={className} />;
    case "money":
      return <MoneyWavyIcon className={className} />;
    case "airplane":
      return <AirplaneInFlightIcon className={className} />;
  }
}
