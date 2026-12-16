import { api, datos, todas } from "@/core/config/api/consumo";
import { unreadStore } from "./notificaciones.store";

const normalizarNotificacion = (notificacion) => ({
    id: notificacion.id,
    tipo: notificacion.tipo ?? "info",
    titulo: notificacion.titulo,
    mensaje: notificacion.mensaje,
    fecha: notificacion.created_at,
    leida: Boolean(notificacion.leida),
});

export const notificacionesService = {
    async list() {
        const notificaciones = (await todas("/notificaciones")).map(normalizarNotificacion);
        unreadStore.set(notificaciones.filter((notificacion) => !notificacion.leida).length);
        return notificaciones;
    },

    async contador() {
        const respuesta = datos(await api.get("/notificaciones/contador"));
        if (!Number.isInteger(respuesta.sin_leer)) {
            throw new Error("El servidor devolvió un contador de notificaciones inválido.");
        }
        unreadStore.set(respuesta.sin_leer);
        return respuesta.sin_leer;
    },

    async marcarLeida(id) {
        await api.patch(`/notificaciones/${id}/leida`);
        unreadStore.set(Math.max(0, (unreadStore.get() ?? 0) - 1));
    },

    async marcarTodas() {
        await api.patch("/notificaciones/leer-todas");
        unreadStore.set(0);
    },

    async registrarDispositivo(token) {
        await api.post("/notificaciones/push/registrar", { token });
    },

    async eliminarDispositivo(token) {
        await api.delete("/notificaciones/push/eliminar", { data: { token } });
    },
};

unreadStore.setLoader(() => notificacionesService.contador());
