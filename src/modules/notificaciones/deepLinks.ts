import type { MensajePush, Notificacion } from "./types";

/** Prefijos internos permitidos: nunca se navega a una URL externa. */
const RUTAS_PERMITIDAS = [
    "/notificaciones",
    "/perfil",
    "/asignaciones",
    "/reportes",
    "/ambientes",
    "/elementos",
];

const texto = (valor: unknown): string | null => {
    if (valor === undefined || valor === null) return null;
    const resultado = String(valor).trim();
    return resultado || null;
};

const idDe = (datos: Record<string, unknown>, clave: string): string | null => {
    const valor = texto(datos[clave]);
    return valor && valor !== "0" ? valor : null;
};

/** Determina la ruta interna a partir del `data` del backend (valores string). */
export function rutaDeNotificacion(payload: MensajePush | Notificacion | null | undefined): string {
    const datosCrudos = (payload as { data?: Record<string, unknown> } | null)?.data;
    const datos: Record<string, unknown> =
        datosCrudos && typeof datosCrudos === "object" ? datosCrudos : {};
    const tipo = texto(datos.tipo) ?? texto((payload as Notificacion | undefined)?.tipo) ?? "general";

    const asignacionId = idDe(datos, "asignacion_id");
    const reporteId = idDe(datos, "reporte_id");
    const ambienteId = idDe(datos, "ambiente_id");
    const elementoId = idDe(datos, "elemento_id");

    switch (tipo) {
        case "rol_asignado":
            return "/perfil";
        case "asignacion_creada":
        case "asignacion_actualizada":
            return asignacionId ? `/asignaciones/${asignacionId}` : "/asignaciones";
        case "reporte_creado":
        case "reporte_actualizado":
            return reporteId ? `/reportes/${reporteId}` : "/reportes";
        case "ambiente_asignado":
            return ambienteId ? `/ambientes/${ambienteId}` : "/ambientes";
        case "stock_actualizado":
            return elementoId ? `/elementos/${elementoId}` : "/elementos";
        case "general":
        default:
            return "/notificaciones";
    }
}

/**
 * Deep links externos (`stockmind://...`): solo se aceptan rutas internas
 * conocidas para no abrir páginas arbitrarias.
 */
export function rutaSeguraDesdeUrl(url: string | null | undefined): string | null {
    if (!url) return null;
    try {
        const sinEsquema = url.replace(/^[a-zA-Z][a-zA-Z\d+.-]*:\/\//, "");
        const [sinFragmento] = sinEsquema.split("#");
        const [pathname] = sinFragmento.split("?");
        if (!pathname?.startsWith("/") || pathname.startsWith("//")) return null;
        const permitida = RUTAS_PERMITIDAS.some(
            (base) => pathname === base || pathname.startsWith(`${base}/`)
        );
        if (!permitida) return null;
        return pathname;
    } catch {
        return null;
    }
}
