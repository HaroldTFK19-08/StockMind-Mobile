import api from "@/core/apiClient";

import type {
    ContadorNotificaciones,
    Notificacion,
    NotificacionesPaginadas,
    PushDevice,
    PushEstado,
    PushResultado,
    PushSendPayload,
    UsuarioConRoles,
} from "./types";

/**
 * Un método por endpoint del contrato `/v1` (bloques A, B, C y D).
 * Todas las peticiones pasan por `apiClient`: Bearer, 401/403/422/500 comunes.
 */
const RUTAS = {
    login: "/auth/login",
    registrar: "/auth/register",
    verificarCodigo: "/auth/verificar-codigo",
    cerrarSesion: "/auth/logout",
    yo: "/auth/me",
    usuario: "/user",
    listar: "/notificaciones",
    contador: "/notificaciones/contador",
    marcarLeida: (id: number | string) => `/notificaciones/${encodeURIComponent(String(id))}/leida`,
    marcarTodas: "/notificaciones/leer-todas",
    pushRegistrar: "/notificaciones/push/registrar",
    pushDispositivos: "/notificaciones/push/dispositivos",
    pushEliminar: "/notificaciones/push/eliminar",
    pushEliminarTodos: "/notificaciones/push/dispositivos",
    pushConfiguracion: "/notificaciones/push/configuracion",
    pushEnviar: "/notificaciones/push/enviar",
    pushEnviarUsuario: "/notificaciones/push/enviar-usuario",
    pushEnviarMultiples: "/notificaciones/push/enviar-multiples",
} as const;

type Respuesta<T> = { data: T };

const cuerpo = <T>(respuesta: Respuesta<T>): T => respuesta.data;

const respuestaPush = (respuesta: Respuesta<PushResultado | { data?: PushResultado }>): PushResultado => {
    const data = respuesta.data;
    const resultado = data && "data" in data && data.data ? data.data : (data as PushResultado);
    if (resultado?.name && resultado.enviados === undefined) {
        // El envío a un token devuelve directamente el id del mensaje de FCM.
        return { ...resultado, enviados: 1, fallidos: 0 };
    }
    return resultado;
};

export const notificacionesService = {
    // ---- Bloque A: auth -----------------------------------------------------
    async login({ correo, contrasena, codigo }: { correo: string; contrasena: string; codigo?: string }) {
        return cuerpo<{ token?: string; usuario?: UsuarioConRoles; message?: string }>(
            await api.post(RUTAS.login, {
                email: correo.trim().toLowerCase(),
                password: contrasena,
                ...(codigo ? { codigo } : {}),
            })
        );
    },

    async registrar(values: Record<string, unknown>) {
        return cuerpo<{ message?: string; data?: UsuarioConRoles }>(
            await api.post(RUTAS.registrar, values)
        );
    },

    async verificarCodigo({ email, codigo }: { email: string; codigo: string }) {
        return cuerpo<{ token?: string; usuario?: UsuarioConRoles; message?: string }>(
            await api.post(RUTAS.verificarCodigo, { email: email.trim().toLowerCase(), codigo })
        );
    },

    async cerrarSesion() {
        return cuerpo<{ message?: string }>(await api.post(RUTAS.cerrarSesion));
    },

    async yo() {
        return cuerpo<UsuarioConRoles>(await api.get(RUTAS.yo));
    },

    async usuario() {
        return cuerpo<UsuarioConRoles>(await api.get(RUTAS.usuario));
    },

    // ---- Bloque B: notificaciones internas ---------------------------------
    async listar(page = 1, params: Record<string, unknown> = {}) {
        return cuerpo<NotificacionesPaginadas>(
            await api.get(RUTAS.listar, { params: { page, ...params } })
        );
    },

    async contador() {
        return cuerpo<ContadorNotificaciones>(await api.get(RUTAS.contador));
    },

    async marcarLeida(id: number | string) {
        return cuerpo<{ message?: string; data?: Notificacion }>(
            await api.patch(RUTAS.marcarLeida(id))
        );
    },

    async marcarTodas() {
        return cuerpo<{ message?: string; cantidad?: number }>(await api.patch(RUTAS.marcarTodas));
    },

    // ---- Bloque C: dispositivos push del usuario ---------------------------
    async registrarToken(token: string) {
        return cuerpo<{ message?: string; data?: { id: number; token_preview: string } }>(
            await api.post(RUTAS.pushRegistrar, { token })
        );
    },

    async listarDispositivos() {
        const respuesta = await api.get<PushDevice[] | { data: PushDevice[] }>(RUTAS.pushDispositivos);
        return Array.isArray(respuesta.data) ? respuesta.data : respuesta.data?.data ?? [];
    },

    async eliminarDispositivo(token: string) {
        return cuerpo<{ message?: string }>(
            await api.delete(RUTAS.pushEliminar, { data: { token } })
        );
    },

    async eliminarTodosDispositivos() {
        return cuerpo<{ message?: string; cantidad?: number }>(
            await api.delete(RUTAS.pushEliminarTodos)
        );
    },

    async estadoPush() {
        const respuesta = await api.get<PushEstado | { data: PushEstado }>(RUTAS.pushConfiguracion);
        const data = respuesta.data;
        return data && "data" in data && data.data ? data.data : (data as PushEstado);
    },

    // ---- Bloque D: envío solo Admin ----------------------------------------
    async enviarPush(payload: PushSendPayload) {
        return respuestaPush(await api.post(RUTAS.pushEnviar, payload));
    },

    async enviarPushAUsuario(payload: PushSendPayload) {
        return respuestaPush(await api.post(RUTAS.pushEnviarUsuario, payload));
    },

    async enviarPushMultiples(payload: PushSendPayload) {
        return respuestaPush(await api.post(RUTAS.pushEnviarMultiples, payload));
    },

    // ---- Alias usados por el código anterior -------------------------------
    /** @deprecated Usar `listar`. */
    list() {
        return this.listar(1);
    },
};

export default notificacionesService;
