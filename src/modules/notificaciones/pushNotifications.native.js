import { Platform } from "react-native";
import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { getMessaging, getToken, onMessage, onTokenRefresh } from "@react-native-firebase/messaging";
import { tokenStorage } from "@/core/storage/tokenStorage";
import { notificacionesService } from "./notificaciones.service";

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});

let tokenPushRegistrado = null;

function tieneConfiguracionFirebaseNativa() {
    if (Platform.OS === "android") {
        return Boolean(Constants.expoConfig?.android?.googleServicesFile);
    }
    if (Platform.OS === "ios") {
        return Boolean(Constants.expoConfig?.ios?.googleServicesFile);
    }
    return false;
}

export async function registrarDispositivoPush() {
    if (Platform.OS === "web") return null;

    const tokenSesion = await tokenStorage.get();
    if (!tokenSesion || tokenSesion.startsWith("stockmind-demo-token")) return null;

    if (!tieneConfiguracionFirebaseNativa()) {
        console.warn(
            "[Push] Falta configurar google-services.json (Android) o GoogleService-Info.plist (iOS) en Expo."
        );
        return null;
    }

    if (!Device.isDevice) return null;

    if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("default", {
            name: "Notificaciones",
            importance: Notifications.AndroidImportance.MAX,
        });
    }

    const permisosActuales = await Notifications.getPermissionsAsync();
    const permisos = permisosActuales.granted
        ? permisosActuales
        : await Notifications.requestPermissionsAsync();

    if (!permisos.granted) {
        console.warn("[Push] El usuario no concedió permiso para recibir notificaciones.");
        return null;
    }

    const token = await getToken(getMessaging());
    if (!token) throw new Error("Firebase no devolvió un token FCM para este dispositivo.");

    await notificacionesService.registrarDispositivo(token);
    tokenPushRegistrado = token;
    return token;
}

export async function eliminarRegistroDispositivoPush() {
    if (!tokenPushRegistrado) return;
    await notificacionesService.eliminarDispositivo(tokenPushRegistrado);
    tokenPushRegistrado = null;
}

export function escucharPush() {
    const messaging = getMessaging();
    const quitarRotacion = onTokenRefresh(messaging, (token) => {
        notificacionesService
            .registrarDispositivo(token)
            .then(() => {
                tokenPushRegistrado = token;
            })
            .catch((error) => {
                console.warn("[Push] No se pudo actualizar el token del dispositivo:", error.message);
            });
    });
    const quitarMensaje = onMessage(messaging, async (mensaje) => {
        const titulo = mensaje.notification?.title ?? mensaje.data?.titulo;
        const cuerpo = mensaje.notification?.body ?? mensaje.data?.mensaje;
        if (!titulo && !cuerpo) return;

        await Notifications.scheduleNotificationAsync({
            content: { title: titulo, body: cuerpo, data: mensaje.data ?? {} },
            trigger: null,
        });
    });

    return () => {
        quitarRotacion();
        quitarMensaje();
    };
}
