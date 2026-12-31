"use client";

import { useState } from "react";
import Link from "next/link";
import { useHeaderTheme, type HeaderTheme } from "@/hooks";
import { CTA_NAV_ITEM, MAIN_NAV_ITEMS } from "@/lib/navigation";
import {
  AnimatedButton,
  CloseIcon,
  HamburgerIcon,
  SolhaLogo,
} from "@/components/ui";
import { NavLink } from "./NavLink";
import { MobileMenu } from "./MobileMenu";

export interface HeaderProps {
  /** Variante inicial en Desktop/Tablet ("light" = logo azul, "dark" = logo blanco Sepia) */
  defaultTheme?: HeaderTheme;
  /** Variante fija/inicial en Phone (ej. "dark" en /cotizador y /galeria, "light" en /inversion y /contacto) */
  phoneDefaultTheme?: HeaderTheme;
  /** Activa cambio automático de variante en Desktop/Tablet según secciones `[data-header-theme]` */
  dynamicScrollTheme?: boolean;
  /** Activa cambio automático de variante también en Phone (`<= 809.98px`) */
  phoneDynamicScrollTheme?: boolean;
}

/**
 * Header fijo global de SOLHÁ (`top: 12px`, `z-8`).
 * Soporta las 4 variantes exactas auditadas en Framer:
 * - `Desktop` (logo `#203F56` + cápsula `#FCFCF2`)
 * - `Desktop Sepia` (logo `#FCFCF2` + cápsula `#FCFCF2`)
 * - `Phone` (barra `#FCFCF2` + borde `#E3E3CC` + logo `#203F56` + hamburguesa `#203F57`)
 * - `Phone Sepia` (barra `#203F56` + logo `#FCFCF2` + hamburguesa `#E3E3CC`)
 */
export function Header({
  defaultTheme = "light",
  phoneDefaultTheme,
  dynamicScrollTheme = true,
  phoneDynamicScrollTheme = true,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const activeTheme = useHeaderTheme({
    defaultTheme,
    enabled: dynamicScrollTheme,
  });

  const resolvedPhoneTheme: HeaderTheme = phoneDynamicScrollTheme
    ? activeTheme
    : (phoneDefaultTheme ?? defaultTheme);
  const resolvedPhoneDark = resolvedPhoneTheme === "dark";

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-[var(--z-header)]">
        {/* Desktop & Tablet (>= 810px): altura 76px, padding 10px 30px */}
        <div className="mx-auto hidden h-[76px] max-w-[1440px] items-center justify-between px-[30px] py-[10px] tablet:flex">
          <Link
            href="/"
            aria-label="Solhá Residencial — Inicio"
            className={`pointer-events-auto transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${
              activeTheme === "dark"
                ? "text-solha-arena focus-visible:outline-solha-arena"
                : "text-solha-navy focus-visible:outline-solha-navy"
            }`}
          >
            <SolhaLogo className="h-[53px] w-[145px]" />
          </Link>

          <nav
            aria-label="Navegación principal"
            className="pointer-events-auto flex h-[56px] items-center rounded-card bg-solha-arena py-[5px] pr-[5px] pl-[15px]"
          >
            <ul className="flex items-center gap-[15px]">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    label={item.label}
                    isAnchor={item.isAnchor}
                    className="px-0.5 py-1"
                  />
                </li>
              ))}
              <li>
                <AnimatedButton
                  label={CTA_NAV_ITEM.label}
                  href={CTA_NAV_ITEM.href}
                  variant="navy"
                  withStarburst={false}
                  className="min-w-[119px]"
                />
              </li>
            </ul>
          </nav>
        </div>

        {/* Phone (<= 809.98px, incluye 768×1024): barra completa con hamburguesa */}
        <div className="flex h-[78px] items-center px-5 tablet:hidden">
          <div
            className={`pointer-events-auto flex h-[58px] w-full items-center justify-between rounded-card border px-2.5 transition-colors duration-300 ${
              resolvedPhoneDark
                ? "border-solha-arena/20 bg-solha-navy text-solha-arena"
                : "border-solha-arena-warm bg-solha-arena text-solha-navy"
            }`}
          >
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              aria-label="Solhá Residencial — Inicio"
              className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <SolhaLogo className="h-[43px] w-[119px]" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={
                menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
              }
              className={`flex h-12 w-12 items-center justify-center rounded-cta transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                resolvedPhoneDark
                  ? "bg-solha-arena-warm text-solha-navy focus-visible:outline-solha-arena"
                  : "bg-solha-navy-cta text-solha-arena focus-visible:outline-solha-navy"
              }`}
            >
              {menuOpen ? (
                <CloseIcon className="h-6 w-6" />
              ) : (
                <HamburgerIcon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
