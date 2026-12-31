"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CTA_NAV_ITEM, MAIN_NAV_ITEMS } from "@/lib/navigation";
import { NavLink } from "./NavLink";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Popover flotante del menú móvil de SOLHÁ (`<= 809.98px`).
 * - Reproduce dimensiones y estilo exactos de Framer: `224px` ancho, `top: 85px`,
 *   fondo `#FFFFFF`, radio `10px`, `padding: 12px`, sombra `0 10px 20px rgba(0,0,0,0.05)`.
 * - Incluye botón lleno `Contáctanos` (`#203F56`, radio `8px`).
 * - Cierra con tecla `Escape`, clic fuera o al navegar a cualquier ruta/ancla.
 */
export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[var(--z-overlay-modal)] tablet:hidden">
          {/* Backdrop transparente para cerrar al tocar fuera */}
          <button
            type="button"
            aria-label="Cerrar menú de navegación"
            onClick={onClose}
            className="fixed inset-0 h-full w-full cursor-default bg-transparent"
          />

          <motion.nav
            aria-label="Menú principal móvil"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.44, 0, 0.15, 1] }}
            className="fixed top-[85px] right-5 w-[224px] rounded-popover bg-solha-white p-3 shadow-mobile-menu"
          >
            <ul className="flex flex-col">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    label={item.label}
                    isAnchor={item.isAnchor}
                    onNavigate={onClose}
                    activeClassName="text-solha-navy font-bold"
                    inactiveClassName="text-solha-navy hover:text-solha-olive"
                    className="flex h-[41px] w-full items-center rounded-[6px] px-3"
                  />
                </li>
              ))}
              <li className="mt-1">
                <Link
                  href={CTA_NAV_ITEM.href}
                  onClick={onClose}
                  className="solha-nav-text flex h-[41px] w-full items-center rounded-menu-cta bg-solha-navy px-3 text-solha-arena transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solha-navy"
                >
                  {CTA_NAV_ITEM.label}
                </Link>
              </li>
            </ul>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
