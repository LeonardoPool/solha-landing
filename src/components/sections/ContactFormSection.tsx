import { ContactFormUI } from "./ContactFormUI";

/**
 * Sección 2 de `/contacto`: `#form` sobre fondo azul marino (`#203F56`).
 */
export function ContactFormSection() {
  return (
    <section
      id="form"
      data-header-theme="dark"
      className="flex w-full flex-col items-center bg-solha-navy px-5 py-20 tablet:px-[30px] tablet:py-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1380px] flex-col items-center gap-10">
        <div className="flex max-w-[828px] flex-col items-center gap-4 text-center">
          <h2 className="solha-h1 text-solha-arena">
            Un refugio inspirado en la serenidad del entorno.
          </h2>
          <p className="solha-body text-solha-sky">
            Envíanos tus mensajes y te ayudaremos a resolver tus dudas
          </p>
        </div>

        <ContactFormUI />
      </div>
    </section>
  );
}
