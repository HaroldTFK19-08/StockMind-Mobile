/**
 * Compatibilidad: los servicios de dominio siguen importando de esta ruta.
 * El cliente real (Bearer, 401/403/422/500) vive en `@/core/apiClient`.
 */
export { api, datos, todas, enviar, baseURL, fieldErrorsDe } from "@/core/apiClient";
export { default } from "@/core/apiClient";
