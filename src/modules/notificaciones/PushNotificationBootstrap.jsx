import { useEffect } from "react";
import { useAuth } from "@/modules/auth/AuthProvider";
import {
    escucharPush,
    registrarDispositivoPush,
} from "./pushNotifications";

export default function PushNotificationBootstrap() {
    const { status, user } = useAuth();

    useEffect(() => {
        if (status !== "ready" || !user?.id) return undefined;

        let activo = true;
        let suscripcionToken;

        registrarDispositivoPush()
            .then((token) => {
                if (!activo || !token) return;
                suscripcionToken = escucharPush();
            })
            .catch((error) => {
                console.warn("[Push] No se pudo registrar este dispositivo:", error.message);
            });

        return () => {
            activo = false;
            suscripcionToken?.();
        };
    }, [status, user?.id]);

    return null;
}
