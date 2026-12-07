import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { Alert, Platform } from "react-native";

import { navigateToLogin } from "@/core/navigation/routerRef";
import { clearSession } from "@/core/session/session";
import { tokenStorage } from "@/core/storage/tokenStorage";

declare const process: { env: Record<string, string | undefined> };

/** Errores del contrato Laravel: { message, errors: { campo: [mensaje] } }. */
export interface ApiErrorBody {
    message?: string;
    errors?: Record<string, string[] | string>;
    [key: string]: unknown;
}

export interface ApiErrorLike extends Error {
    status?: number;
    fieldErrors?: Record<string, string>;
    isNetworkError?: boolean;
    data?: unknown;
}

const DEMO_TOKEN_PREFIX = "stockmind-demo-token";

const apiUrl = (process.env.EXPO_PUBLIC_API_URL ?? "").replace(/\/+$/, "");
export const baseURL = apiUrl.endsWith("/v1") ? apiUrl : `${apiUrl}/v1`;

export const api = axios.create({
    baseURL,
    timeout: 15000,
    headers: { Accept: "application/json" },
});

const primerError = (valor: string[] | string): string =>
    Array.isArray(valor) ? valor[0] ?? "" : String(valor);

export const fieldErrorsDe = (data?: ApiErrorBody | null): Record<string, string> => {
    if (!data?.errors || typeof data.errors !== "object") return {};
    return Object.entries(data.errors).reduce<Record<string, string>>((acc, [campo, mensajes]) => {
        const texto = primerError(mensajes).trim();
        if (texto) acc[campo] = texto;
        return acc;
    }, {});
};

api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
    const token = await tokenStorage.get();
    if (token && !token.startsWith(DEMO_TOKEN_PREFIX)) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (respuesta) => respuesta,
    async (error: AxiosError<ApiErrorBody>) => {
        const status = error.response?.status ?? 0;
        const data = error.response?.data ?? undefined;
        const fieldErrors = fieldErrorsDe(data);
        const enriquecido = error as unknown as ApiErrorLike;

        enriquecido.status = status;
        enriquecido.fieldErrors = fieldErrors;
        // `errors` se conserva por compatibilidad con el contrato del backend.
        (enriquecido as ApiErrorLike & { errors?: Record<string, string> }).errors = fieldErrors;
        enriquecido.data = data;
        enriquecido.isNetworkError = !error.response;

        if (status === 401) {
            await clearSession();
            navigateToLogin();
            enriquecido.message = "Tu sesión no es válida o ha expirado. Inicia sesión nuevamente.";
        } else if (status === 403) {
            enriquecido.message = "Sin permisos";
            if (Platform.OS !== "web") {
                Alert.alert("Sin permisos", "No tienes permisos para realizar esta acción.");
            }
        } else if (status === 422) {
            enriquecido.message = data?.message?.trim() || "Revisa los campos indicados.";
        } else if (status === 500 || status === 502) {
            enriquecido.message = "Servidor no disponible";
        } else if (!error.response) {
            enriquecido.message = "No se pudo conectar con el servidor.";
        } else {
            enriquecido.message = data?.message?.trim() || "Ocurrió un error inesperado.";
        }

        return Promise.reject(enriquecido);
    }
);

/** Laravel responde { message, data: {...} } al crear, ver y actualizar. */
export const datos = (respuesta: { data?: { data?: unknown; [key: string]: unknown } }): unknown =>
    respuesta.data?.data ?? respuesta.data;

/** Trae TODAS las páginas de un listado (el backend usa paginate(10)). */
export async function todas(ruta: string, params?: Record<string, unknown>): Promise<unknown[]> {
    let lista: unknown[] = [];
    let pagina = 1;
    let ultima = 1;

    do {
        const { data } = await api.get(ruta, { params: { ...params, page: pagina } });
        if (Array.isArray(data)) return data; // /centros no está paginado
        lista = lista.concat(data.data ?? []);
        ultima = Number(data.last_page ?? 1);
        pagina += 1;
    } while (pagina <= ultima);

    return lista;
}

/** Crear (post) o actualizar (put). Si lleva una foto se envía como FormData. */
export function enviar(metodo: "post" | "put", url: string, values: Record<string, unknown>) {
    const llevaFoto = Object.values(values).some(
        (valor) => Boolean(valor) && typeof valor === "object" && "uri" in (valor as object)
    );
    if (!llevaFoto) return api.request({ method: metodo, url, data: values });

    const form = new FormData();
    // Laravel no lee archivos en un PUT, por eso se manda POST con _method=PUT.
    if (metodo === "put") form.append("_method", "PUT");

    for (const [campo, valor] of Object.entries(values)) {
        if (valor == null) continue;
        if (Array.isArray(valor)) {
            valor.forEach((item) => form.append(`${campo}[]`, String(item)));
        } else if (typeof valor === "object" && "uri" in valor) {
            const archivo = valor as { uri: string; file?: unknown; fileName?: string; mimeType?: string };
            form.append(
                campo,
                (archivo.file as Blob) ?? {
                    uri: archivo.uri,
                    name: archivo.fileName ?? "foto.jpg",
                    type: archivo.mimeType ?? "image/jpeg",
                } as never
            );
        } else {
            form.append(campo, String(valor));
        }
    }
    return api.post(url, form);
}

export default api;
