"use client";

import { SOLHA_LINKS } from "@/lib/assets";
import { useSmoothScroll } from "@/components/animations";
import {
  AnimatedButton,
  EnvelopeSimpleIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui";

/**
 * Hero 50/50 de `/contacto`:
 * - Izquierda: datos de contacto + CTA `Enviar Mensaje` (desplaza a `#form`, oculto en `<= 809.98px`).
 * - Derecha: `<iframe>` oficial de Google Maps (Indomo Desarrollos) + botón `Ver en Google Maps`.
 */
export function ContactHeroSection() {
  const { scrollToAnchor } = useSmoothScroll();

  return (
    <section className="flex w-full flex-col bg-solha-arena tablet:h-screen tablet:min-h-[680px] tablet:flex-row">
      {/* Columna izquierda: información de contacto */}
      <div className="flex w-full flex-col justify-between gap-10 bg-solha-arena px-5 pt-[130px] pb-10 tablet:h-full tablet:w-1/2 tablet:px-[30px] tablet:pt-[150px] tablet:pb-[40px]">
        <div className="flex max-w-[660px] flex-col gap-4">
          <h1 className="solha-h1 text-solha-navy">Contáctanos</h1>
          <p className="solha-body text-solha-navy">
            Estamos aquí para resolver todas tus dudas y ayudarte a encontrar la
            mejor opción.
          </p>
        </div>

        <div className="flex flex-col items-start gap-5">
          {/* Email original en Hero de /contacto (discrepancia con ventas@indomo.com del Footer documentada) */}
          <div className="flex items-start gap-3 text-solha-navy">
            <EnvelopeSimpleIcon className="h-6 w-6 shrink-0" />
            <span className="solha-body">
              {SOLHA_LINKS.contact.contactHeroEmailOriginal}
            </span>
          </div>

          {/* Teléfono con enlace a WhatsApp */}
          <a
            href={SOLHA_LINKS.external.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-solha-navy transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solha-navy"
          >
            <PhoneIcon className="h-6 w-6 shrink-0" />
            <span className="solha-body">
              {SOLHA_LINKS.contact.phoneDisplayHero}
            </span>
          </a>

          {/* Dirección */}
          <div className="flex items-start gap-3 text-solha-navy">
            <MapPinIcon className="h-6 w-6 shrink-0" />
            <span className="solha-body">
              {SOLHA_LINKS.contact.addressHero}
            </span>
          </div>

          {/* Botón Enviar Mensaje: visible en >= 810px, oculto en <= 809.98px (fiel a Framer) */}
          <div className="hidden pt-2 tablet:block">
            <AnimatedButton
              label="Enviar Mensaje"
              variant="navy"
              withStarburst
              onClick={() => {
                window.history.pushState(null, "", "#form");
                scrollToAnchor("#form");
              }}
            />
          </div>
        </div>
      </div>

      {/* Columna derecha: Google Maps embebido + CTA flotante Ver en Google Maps */}
      <div className="relative h-[420px] w-full bg-solha-arena-warm/40 tablet:h-full tablet:w-1/2">
        <iframe
          title="Ubicación de Indomo Desarrollos en Google Maps"
          src={SOLHA_LINKS.external.googleMapsOfficeEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center px-4">
          <div className="pointer-events-auto">
            <AnimatedButton
              label="Ver en Google Maps"
              href={SOLHA_LINKS.external.googleMapsOfficeHero}
              external
              variant="navy"
              withStarburst={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
