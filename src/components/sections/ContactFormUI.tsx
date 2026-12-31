"use client";

import { useState, type FormEvent } from "react";
import type {
  ContactEmailDeliveryOptions,
  ContactEmailServiceContract,
  ContactFormPayload,
  ContactFormStatus,
  ContactRoleOption,
} from "@/types/integrations";

const ROLE_OPTIONS: readonly ContactRoleOption[] = [
  "Comprador",
  "Asesor",
  "Otro",
  "Inversor",
  "Desarrollador",
] as const;

interface ContactFormUIProps {
  /**
   * Contrato opcional para conectar Resend (incluyendo correo de confirmación)
   * en una fase posterior sin reconstruir la interfaz del formulario.
   * Mientras sea `undefined`, no se envían solicitudes ni se simulan confirmaciones.
   */
  emailService?: ContactEmailServiceContract;
  deliveryOptions?: ContactEmailDeliveryOptions;
}

const SELECT_CHEVRON_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='rgb(153,153,153)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")";

/**
 * Interfaz visual fiel del formulario `#form` de `/contacto`.
 * - Campos exactos del original: Nombre (requerido), Teléfono (requerido),
 *   Correo Electrónico (opcional), ¿Quién eres? (select requerido con 5 opciones).
 * - Sin envío activo ni simulaciones mientras Resend no esté conectado.
 */
export function ContactFormUI({
  emailService,
  deliveryOptions,
}: ContactFormUIProps) {
  const [values, setValues] = useState<ContactFormPayload>({
    nombre: "",
    telefono: "",
    correoElectronico: "",
    quienEres: "",
  });

  const [status, setStatus] = useState<ContactFormStatus>(
    emailService ? "idle" : "disabled-pending-integration"
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Mientras la integración con Resend no esté activa:
    // no enviar solicitudes externas ni mostrar falsas confirmaciones de envío.
    if (!emailService) {
      setStatus("disabled-pending-integration");
      return;
    }

    setStatus("submitting");
    const result = await emailService.sendLeadNotification(
      values,
      deliveryOptions
    );
    setStatus(result.ok ? "success" : "error");
  };

  const isSubmitting = status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-[1380px] flex-col gap-5 p-0 tablet:p-5"
      data-integration-ready={emailService ? "resend" : "pending"}
    >
      {/* Campo 1: Nombre (requerido) */}
      <label className="flex w-full flex-col gap-2">
        <span className="font-sans text-[14px] leading-[16.8px] font-medium text-solha-arena">
          Nombre
        </span>
        <input
          type="text"
          name="nombre"
          required
          autoComplete="name"
          placeholder="Escribe tu nombre"
          value={values.nombre}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, nombre: e.target.value }))
          }
          className="h-10 w-full rounded-card border border-transparent bg-[var(--color-solha-input-bg)] px-3 font-sans text-[14px] leading-[16.8px] text-solha-arena placeholder:text-solha-input-placeholder focus:border-solha-sky focus:outline-none"
        />
      </label>

      {/* Campo 2: Teléfono (requerido) */}
      <label className="flex w-full flex-col gap-2">
        <span className="font-sans text-[14px] leading-[16.8px] font-medium text-solha-arena">
          Teléfono
        </span>
        <input
          type="tel"
          name="telefono"
          required
          autoComplete="tel"
          placeholder="Escribe teléfono"
          value={values.telefono}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, telefono: e.target.value }))
          }
          className="h-10 w-full rounded-card border border-transparent bg-[var(--color-solha-input-bg)] px-3 font-sans text-[14px] leading-[16.8px] text-solha-arena placeholder:text-solha-input-placeholder focus:border-solha-sky focus:outline-none"
        />
      </label>

      {/* Campo 3: Correo Electrónico (opcional) */}
      <label className="flex w-full flex-col gap-2">
        <span className="font-sans text-[14px] leading-[16.8px] font-medium text-solha-arena">
          Correo Electrónico
        </span>
        <input
          type="email"
          name="correoElectronico"
          autoComplete="email"
          placeholder="Escribe tu correo"
          value={values.correoElectronico}
          onChange={(e) =>
            setValues((prev) => ({
              ...prev,
              correoElectronico: e.target.value,
            }))
          }
          className="h-10 w-full rounded-card border border-transparent bg-[var(--color-solha-input-bg)] px-3 font-sans text-[14px] leading-[16.8px] text-solha-arena placeholder:text-solha-input-placeholder focus:border-solha-sky focus:outline-none"
        />
      </label>

      {/* Campo 4: ¿Quién eres? (select requerido con 5 opciones exactas) */}
      <label className="flex w-full flex-col gap-2">
        <span className="font-sans text-[14px] leading-[16.8px] font-medium text-solha-arena">
          ¿Quién eres?
        </span>
        <select
          name="quienEres"
          required
          value={values.quienEres}
          onChange={(e) =>
            setValues((prev) => ({
              ...prev,
              quienEres: e.target.value as ContactRoleOption | "",
            }))
          }
          style={{
            backgroundImage: SELECT_CHEVRON_DATA_URI,
            backgroundPosition: "right 12px center",
            backgroundRepeat: "no-repeat",
          }}
          className={`h-10 w-full appearance-none rounded-card border border-transparent bg-[var(--color-solha-input-bg)] px-3 pr-9 font-sans text-[14px] leading-[16.8px] focus:border-solha-sky focus:outline-none ${
            values.quienEres === ""
              ? "text-solha-sky"
              : "text-solha-arena"
          }`}
        >
          <option value="" disabled className="bg-solha-navy text-solha-sky">
            Selecciona una opción…
          </option>
          {ROLE_OPTIONS.map((role) => (
            <option
              key={role}
              value={role}
              className="bg-solha-navy text-solha-arena"
            >
              {role}
            </option>
          ))}
        </select>
      </label>

      {/* Botón Enviar (full-width `#E3E3CC`, altura 40px, radio 4px) */}
      <div className="pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-10 w-full cursor-pointer items-center justify-center rounded-card bg-solha-arena-warm font-sans text-[14px] font-medium text-solha-navy transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solha-arena disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Enviando..." : "Enviar"}
        </button>
      </div>
    </form>
  );
}
