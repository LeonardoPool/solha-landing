import {
  RollingTextButton,
  type RollingButtonVariant,
} from "@/components/animations";
import { StarburstIcon } from "./Icons";

interface AnimatedButtonProps {
  label: string;
  href?: string;
  external?: boolean;
  variant?: RollingButtonVariant;
  /** Muestra el ícono starburst de 8 rayos oficial de SOLHÁ */
  withStarburst?: boolean;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

/**
 * Botón CTA principal de SOLHÁ.
 * Envuelve `RollingTextButton` (Etapa 3) e inyecta el `StarburstIcon` oficial cuando corresponde.
 */
export function AnimatedButton({
  label,
  href,
  external,
  variant = "navy",
  withStarburst = true,
  className,
  ariaLabel,
  onClick,
  type = "button",
  disabled = false,
}: AnimatedButtonProps) {
  const icon = withStarburst ? <StarburstIcon /> : undefined;

  if (href) {
    return (
      <RollingTextButton
        label={label}
        href={href}
        external={external}
        variant={variant}
        icon={icon}
        className={className}
        ariaLabel={ariaLabel}
        onClick={onClick}
      />
    );
  }

  return (
    <RollingTextButton
      label={label}
      variant={variant}
      icon={icon}
      className={className}
      ariaLabel={ariaLabel}
      onClick={onClick}
      type={type}
      disabled={disabled}
    />
  );
}
