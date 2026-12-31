/**
 * SOLHÁ Residencial — Contratos Arquitectónicos para Integraciones Futuras
 *
 * Este archivo define únicamente interfaces y tipos TypeScript para desacoplar
 * la capa visual de las integraciones futuras aprobadas:
 *   1. Cotizador integrado con IRIS (actualmente interfaz visual estática).
 *   2. Formulario de contacto con Resend + correo de confirmación (actualmente sin envío activo).
 *
 * NO realiza solicitudes externas, NO simula envíos ni define credenciales.
 */

/* ==========================================================================
   1. CONTRATO FUTURO: COTIZADOR IRIS
   ========================================================================== */

export type CotizadorIntegrationMode = "static-preview" | "iris";

export interface IrisZonePreview {
  id: string;
  label: string;
}

export interface CotizadorContainerProps {
  /**
   * "static-preview": reproduce visualmente el cotizador de referencia sin lógica comercial.
   * "iris": reservado para montar el adaptador oficial de IRIS cuando esté disponible.
   */
  mode?: CotizadorIntegrationMode;
  /**
   * Slot opcional para inyectar el componente/adaptador de IRIS sin modificar
   * la estructura visual de la página /cotizador.
   */
  irisAdapterSlot?: React.ReactNode;
}

/* ==========================================================================
   2. CONTRATO FUTURO: FORMULARIO DE CONTACTO + RESEND
   ========================================================================== */

export type ContactRoleOption =
  | "Comprador"
  | "Asesor"
  | "Otro"
  | "Inversor"
  | "Desarrollador";

export interface ContactFormPayload {
  nombre: string;
  telefono: string;
  correoElectronico?: string;
  quienEres: ContactRoleOption | "";
}

export type ContactFormStatus =
  | "idle"
  | "disabled-pending-integration"
  | "submitting"
  | "success"
  | "error";

export interface ContactEmailDeliveryOptions {
  /** Destinatario principal de notificaciones de leads (definir al activar Resend) */
  recipientAddress?: string;
  /** Habilita el envío futuro de correo de confirmación al prospecto si proporcionó email */
  sendConfirmationEmail?: boolean;
}

export interface ContactEmailServiceContract {
  /**
   * Firma preparada para conectar el adaptador de Resend (p. ej. vía Route Handler / Server Action)
   * sin reconstruir los campos ni la estructura del formulario.
   */
  sendLeadNotification: (
    payload: ContactFormPayload,
    options?: ContactEmailDeliveryOptions
  ) => Promise<{ ok: boolean; error?: string }>;
}
