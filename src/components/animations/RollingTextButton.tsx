import type { ReactNode } from "react";
import Link from "next/link";

export type RollingButtonVariant = "navy" | "arena";

interface RollingTextButtonBaseProps {
  label: string;
  /** Variante visual de SOLHÁ: "navy" (Variant 1 oscuro) o "arena" (Variant 2 claro) */
  variant?: RollingButtonVariant;
  /** Ícono starburst opcional (16×22px) que rueda junto con el texto */
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
}

interface RollingLinkProps extends RollingTextButtonBaseProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface RollingNativeButtonProps extends RollingTextButtonBaseProps {
  href?: undefined;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export type RollingTextButtonProps = RollingLinkProps | RollingNativeButtonProps;

const VARIANT_CLASSES: Record<RollingButtonVariant, string> = {
  navy: "bg-solha-navy-cta text-solha-arena focus-visible:outline-solha-navy",
  arena: "bg-solha-arena-warm text-solha-navy focus-visible:outline-solha-arena",
};

/**
 * Botón CTA con efecto vertical roll-up de 32px fiel a Framer (`Variant 1` / `Variant 2`).
 * - Implementado en CSS puro (`transform: translateY(-32px)` en GPU), sin JS en runtime.
 * - Incluye estados `:hover`, `:focus-visible` y `:active`.
 * - La capa duplicada está marcada `aria-hidden="true"` para lectores de pantalla.
 * - Desactiva el desplazamiento bajo `prefers-reduced-motion: reduce`.
 */
export function RollingTextButton({
  label,
  variant = "navy",
  icon,
  className = "",
  ariaLabel,
  href,
  external,
  onClick,
  type = "button",
  disabled = false,
}: RollingTextButtonProps) {
  const baseClasses = [
    "solha-rolling-btn group relative inline-flex h-[46px] items-center justify-center rounded-cta px-3 py-3",
    "solha-cta-text cursor-pointer select-none transition-transform duration-150 active:scale-[0.98]",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-60",
    VARIANT_CLASSES[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const innerContent = (
    <span className="solha-rolling-viewport relative block h-[22px] overflow-hidden">
      <span className="solha-rolling-track flex flex-col items-center">
        <span className="flex h-[22px] items-center gap-[10px] leading-[22px]">
          {icon ? (
            <span className="inline-flex h-[22px] w-4 shrink-0 items-center justify-center">
              {icon}
            </span>
          ) : null}
          <span className="whitespace-nowrap">{label}</span>
        </span>
        <span
          aria-hidden="true"
          className="mt-[10px] flex h-[22px] items-center gap-[10px] leading-[22px]"
        >
          {icon ? (
            <span className="inline-flex h-[22px] w-4 shrink-0 items-center justify-center">
              {icon}
            </span>
          ) : null}
          <span className="whitespace-nowrap">{label}</span>
        </span>
      </span>
    </span>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          onClick={onClick}
          className={baseClasses}
        >
          {innerContent}
        </a>
      );
    }

    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        onClick={onClick}
        className={baseClasses}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      className={baseClasses}
    >
      {innerContent}
    </button>
  );
}
