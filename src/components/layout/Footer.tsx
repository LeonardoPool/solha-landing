import { SOLHA_LINKS } from "@/lib/assets";
import { FooterCurtain } from "@/components/animations";
import {
  EnvelopeSimpleIcon,
  FacebookIcon,
  IndomoLogo,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui";
import { CtaBanner, type CtaBannerVariant } from "./CtaBanner";

export type FooterVariant = CtaBannerVariant | "minimal";

interface FooterProps {
  /**
   * - "sunset":    Banner atardecer + bloque oscuro (`/`, `/cotizador`, `/galeria`)
   * - "inversion": Banner costa turquesa + bloque oscuro (`/inversion`)
   * - "minimal":   Solo bloque oscuro sin banner superior (`/contacto`)
   */
  variant?: FooterVariant;
}

/**
 * Footer reutilizable de SOLHÁ con efecto cortina (`FooterCurtain`).
 * Aplica correcciones editoriales aprobadas (`Términos y condiciones`, `Benito Juárez`)
 * y conserva `ventas@indomo.com` como referencia del footer.
 */
export function Footer({ variant = "sunset" }: FooterProps) {
  return (
    <FooterCurtain className="w-full">
      <footer id="footer" className="w-full">
        {variant !== "minimal" ? <CtaBanner variant={variant} /> : null}

        <div
          data-header-theme="dark"
          className="w-full bg-solha-footer-bg px-5 pt-12 pb-20 tablet:px-[50px] tablet:pt-[50px] tablet:pb-[110px]"
        >
          <div className="mx-auto flex w-full max-w-[1340px] flex-col gap-12 tablet:gap-[69px]">
            {/* Fila superior: 2 columnas en >= 810px, 1 columna apilada en <= 809px */}
            <div className="grid grid-cols-1 gap-10 tablet:grid-cols-2 tablet:gap-[50px]">
              {/* Columna 1: Logo INDOMO + descripción */}
              <div className="flex flex-col gap-6">
                <IndomoLogo className="h-[42px] w-[189px]" />
                <p className="solha-body max-w-[640px] text-solha-footer-muted">
                  Somos INDOMO DESARROLLOS, creamos desarrollos que impulsan el
                  crecimiento del sureste mexicano, ofreciendo inversiones
                  seguras y proyectos con visión a futuro.
                </p>
              </div>

              {/* Columna 2: Datos de contacto + redes sociales */}
              <div className="flex flex-col gap-6">
                <p className="solha-body font-bold text-solha-white">
                  Contáctanos
                </p>

                <div className="flex flex-col gap-4 text-[16px] leading-[19.2px] font-normal text-solha-arena">
                  <div className="flex items-start gap-3">
                    <EnvelopeSimpleIcon className="h-6 w-6 shrink-0 text-solha-arena" />
                    <span>{SOLHA_LINKS.contact.footerEmail}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <PhoneIcon className="h-6 w-6 shrink-0 text-solha-arena" />
                    <span>{SOLHA_LINKS.contact.phoneDisplayFooter}</span>
                  </div>

                  <a
                    href={SOLHA_LINKS.external.googleMapsOfficeFooter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solha-arena"
                  >
                    <MapPinIcon className="h-6 w-6 shrink-0 text-solha-arena" />
                    <span>{SOLHA_LINKS.contact.addressFooter}</span>
                  </a>
                </div>

                {/* Redes sociales: Facebook (INDOMO) + Instagram (SOLHÁ) */}
                <div className="flex items-center gap-3 pt-1">
                  <a
                    href={SOLHA_LINKS.external.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook de Indomo Desarrollos"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-solha-white text-solha-white transition-colors hover:bg-solha-white hover:text-solha-footer-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solha-white"
                  >
                    <FacebookIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={SOLHA_LINKS.external.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram de Solhá"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-solha-white text-solha-white transition-colors hover:bg-solha-white hover:text-solha-footer-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solha-white"
                  >
                    <InstagramIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Barra legal inferior */}
            <div className="flex flex-col items-center justify-between gap-[15px] border-t border-white/15 pt-[30px] text-center tablet:flex-row tablet:text-left">
              <p className="solha-body text-solha-footer-legal">
                {SOLHA_LINKS.legal.copyright}
              </p>
              <p className="solha-body text-solha-footer-legal">
                {SOLHA_LINKS.legal.termsLabel}
              </p>
              <p className="solha-body text-solha-footer-legal">
                {SOLHA_LINKS.legal.privacyLabel}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </FooterCurtain>
  );
}
