"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSmoothScroll } from "@/components/animations";

interface NavLinkProps {
  href: string;
  label: string;
  isAnchor?: boolean;
  className?: string;
  activeClassName?: string;
  inactiveClassName?: string;
  onNavigate?: () => void;
}

/**
 * Enlace de navegación consciente de la ruta activa y de anclas en la misma página (`/#mapa`).
 */
export function NavLink({
  href,
  label,
  isAnchor = false,
  className = "",
  activeClassName = "text-solha-navy",
  inactiveClassName = "text-solha-nav-muted hover:text-solha-olive",
  onNavigate,
}: NavLinkProps) {
  const pathname = usePathname();
  const { scrollToAnchor } = useSmoothScroll();

  const isActive = !isAnchor && pathname === href;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isAnchor && href.startsWith("/#") && pathname === "/") {
      event.preventDefault();
      const hash = href.slice(1);
      window.history.pushState(null, "", hash);
      scrollToAnchor(hash);
    }
    onNavigate?.();
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      aria-current={isActive ? "page" : undefined}
      className={`solha-nav-text transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solha-navy ${
        isActive ? activeClassName : inactiveClassName
      } ${className}`.trim()}
    >
      {label}
    </Link>
  );
}
