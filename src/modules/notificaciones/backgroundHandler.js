import { getMessaging, setBackgroundMessageHandler } from "@react-native-firebase/messaging";

import { CLAVES, queryClient } from "@/core/queryClient";

/**
 * Se registra desde `index.js`, antes del árbol de React. Con la app en segundo
 * plano o cerrada, FCM solo puede actualizar datos (sin navegar ni mostrar UI).
 * La apertura por tap se resuelve en `PushProvider` con onNotificationOpenedApp /
 * getInitialNotification.
 */
export async function backgroundMessageHandler() {
    try {
        await queryClient.invalidateQueries({ queryKey: CLAVES.notificaciones });
        await queryClient.invalidateQueries({ queryKey: CLAVES.contador });
    } catch {
        // El handler nunca debe lanzar: no hay UI para mostrar el error.
    }
}

try {
    const messaging = getMessaging();
    setBackgroundMessageHandler(messaging, backgroundMessageHandler);
} catch {
    // Sin módulos nativos (por ejemplo, en el navegador) no hay handler que registrar.
}
