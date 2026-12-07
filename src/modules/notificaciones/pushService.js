import {
    AuthorizationStatus,
    getMessaging,
    getToken as getFcmToken,
    hasPermission,
    onMessage,
    onNotificationOpenedApp,
    onTokenRefresh,
    requestPermission as requestFirebasePermission,
    getInitialNotification,
} from "@react-native-firebase/messaging";
import * as Notificaciones from "expo-notifications";
import { PermissionsAndroid, Platform } from "react-native";

import { tokenStorage } from "@/core/storage/tokenStorage";
import { notificacionesService } from "./notificacionesService";

/** El token FCM vive SOLO en memoria: nunca se guarda en AsyncStorage/SecureStore. */
let tokenFcmEnMemoria = null;
let mensajeria = null;
let cancelarRefresco = null;
let cancelarPrimerPlano = null;
let inicializandoPrimerPlano = false;
const receptores = new Set();
const mensajesRecientes = new Set();
const DEMO_TOKEN_PREFIX = "stockmind-demo-token";
export const CANAL_ANDROID = "stockmind-default";

const nativo = () => Platform.OS !== "web";

const obtenerMessaging = () => {
    if (!nativo()) return null;
    if (!mensajeria) {
        try {
            mensajeria = getMessaging();
        } catch {
            return null;
        }
    }
    return mensajeria;
};

const autorizado = (estado) =>
    estado === AuthorizationStatus.AUTHORIZED || estado === AuthorizationStatus.PROVISIONAL;

const haySesionSanctum = async () => {
    const token = await tokenStorage.get();
    return Boolean(token && !token.startsWith(DEMO_TOKEN_PREFIX));
};

/** Canal por defecto usado por FCM en Android 8+. */
export async function configurarCanalAndroid() {
    if (Platform.OS !== "android") return;
    try {
        await Notificaciones.setNotificationChannelAsync(CANAL_ANDROID, {
            name: "Notificaciones",
            importance: Notificaciones.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: "#39A900",
            description: "Avisos internos de StockMind",
        });
    } catch {
        // Un canal ya creado no se puede borrar; no es un error funcional.
    }
}

/** Estado actual del permiso (sin mostrar diálogos). */
export async function estadoPermiso() {
    const messaging = obtenerMessaging();
    if (!messaging) return false;
    try {
        return autorizado(await hasPermission(messaging));
    } catch {
        return false;
    }
}

/**
 * Pide permiso al usuario. Android 13+ requiere además POST_NOTIFICATIONS.
 * iOS usa la API nativa de Firebase (no Notification.requestPermission()).
 */
export async function requestPermission() {
    const messaging = obtenerMessaging();
    if (!messaging) return false;

    if (Platform.OS === "android" && Platform.Version >= 33) {
        try {
            const permiso = PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS;
            const concedido = await PermissionsAndroid.check(permiso);
            if (!concedido) {
                const resultado = await PermissionsAndroid.request(permiso);
                if (resultado !== PermissionsAndroid.RESULTS.GRANTED) return false;
            }
        } catch {
            return false;
        }
    }

    try {
        if (autorizado(await hasPermission(messaging))) return true;
        const estado = await requestFirebasePermission(messaging, {
            alert: true,
            badge: true,
            sound: true,
        });
        return autorizado(estado);
    } catch {
        return false;
    }
}

/** Obtiene el token FCM y lo mantiene únicamente en memoria. */
export async function getToken() {
    const messaging = obtenerMessaging();
    if (!messaging || !(await estadoPermiso())) return null;
    try {
        const token = await getFcmToken(messaging);
        tokenFcmEnMemoria = token || null;
        return tokenFcmEnMemoria;
    } catch {
        return null;
    }
}

export const tokenFcmActual = () => tokenFcmEnMemoria;

export const limpiarTokenFcm = () => {
    tokenFcmEnMemoria = null;
};

/** Registra el token en el backend solo si ya hay token Sanctum válido. */
export async function registrarTokenEnBackend(token) {
    if (!token || !(await haySesionSanctum())) return false;
    try {
        await notificacionesService.registrarToken(token);
        return true;
    } catch {
        return false;
    }
}

/** Tras login/verificar-codigo: pide permiso, obtiene el token y lo registra. */
export async function activarPushTrasLogin() {
    if (!(await requestPermission())) return false;
    const token = await getToken();
    return registrarTokenEnBackend(token);
}

/** Al abrir la app con sesión existente: registra si el permiso ya estaba dado. */
export async function sincronizarTokenTrasLogin() {
    if (!(await estadoPermiso())) return false;
    await configurarCanalAndroid();
    const token = await getToken();
    return registrarTokenEnBackend(token);
}

/** Desvincula el dispositivo antes de borrar la sesión. Nunca falla en silencio. */
export async function desvincularDispositivoPush() {
    const token = tokenFcmEnMemoria ?? (await getToken());
    limpiarTokenFcm();
    if (!token || !(await haySesionSanctum())) return false;
    await notificacionesService.eliminarDispositivo(token);
    return true;
}

/** Mantiene el backend actualizado cuando Firebase rota el token. */
export async function registrarRefrescoToken() {
    const messaging = obtenerMessaging();
    if (!messaging || cancelarRefresco) return () => {};

    cancelarRefresco = onTokenRefresh(messaging, async (token) => {
        tokenFcmEnMemoria = token;
        await registrarTokenEnBackend(token);
    });
    const suscripcion = cancelarRefresco;
    return () => {
        suscripcion();
        if (cancelarRefresco === suscripcion) cancelarRefresco = null;
    };
}

/**
 * Suscripción única a mensajes en primer plano. Un push solo invalida las
 * consultas: la fuente de verdad sigue siendo la API de notificaciones.
 */
export function suscribirseMensajesPrimerPlano(receptor) {
    receptores.add(receptor);

    if (!cancelarPrimerPlano && !inicializandoPrimerPlano) {
        inicializandoPrimerPlano = true;
        const messaging = obtenerMessaging();
        if (!messaging) {
            inicializandoPrimerPlano = false;
        } else {
            cancelarPrimerPlano = onMessage(messaging, (mensaje) => {
                const id = mensaje?.messageId || mensaje?.data?.id ||
                    `${mensaje?.notification?.title ?? ""}-${mensaje?.notification?.body ?? ""}`;
                if (mensajesRecientes.has(id)) return;
                mensajesRecientes.add(id);
                if (mensajesRecientes.size > 20) {
                    mensajesRecientes.delete(mensajesRecientes.values().next().value);
                }
                receptores.forEach((escuchar) => {
                    try {
                        escuchar(mensaje);
                    } catch {
                        // Un receptor roto no detiene a los demás.
                    }
                });
            });
            inicializandoPrimerPlano = false;
        }
    }

    return () => {
        receptores.delete(receptor);
        if (receptores.size === 0 && cancelarPrimerPlano) {
            cancelarPrimerPlano();
            cancelarPrimerPlano = null;
        }
    };
}

/** Notificación que abrió la app (cold start). */
export async function notificacionInicial() {
    const messaging = obtenerMessaging();
    if (!messaging) return null;
    try {
        return await getInitialNotification(messaging);
    } catch {
        return null;
    }
}

/** Notificación tocada con la app en segundo plano. */
export function suscribirseAperturas(handler) {
    const messaging = obtenerMessaging();
    if (!messaging) return () => {};
    return onNotificationOpenedApp(messaging, (mensaje) => handler(mensaje));
}

// Aliases delgados: el contrato vive en notificacionesService.
export const listarDispositivos = () => notificacionesService.listarDispositivos();
export const eliminarDispositivo = (token) => notificacionesService.eliminarDispositivo(token);
export const eliminarTodos = () => notificacionesService.eliminarTodosDispositivos();
export const obtenerEstadoPush = () => notificacionesService.estadoPush();
export const enviarPush = (payload) => notificacionesService.enviarPush(payload);
export const enviarPushAUsuario = (payload) => notificacionesService.enviarPushAUsuario(payload);
export const enviarPushMultiples = (payload) => notificacionesService.enviarPushMultiples(payload);
