import { useCallback, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import * as Linking from "expo-linking";

import { CLAVES } from "@/core/queryClient";
import { onSessionCleared } from "@/core/session/session";
import { useAuth } from "@/modules/auth";
import { rutaDeNotificacion, rutaSeguraDesdeUrl } from "./deepLinks";
import { useContadorNotificaciones } from "./hooks/useNotificaciones";
import { unreadStore } from "./notificaciones.store";
import { notificacionesService } from "./notificacionesService";
import {
    configurarCanalAndroid,
    limpiarTokenFcm,
    notificacionInicial,
    registrarRefrescoToken,
    sincronizarTokenTrasLogin,
    suscribirseAperturas,
    suscribirseMensajesPrimerPlano,
} from "./pushService";

/**
 * Puente entre FCM y la app: mantiene el contador, registra el dispositivo de
 * una sesión existente y ejecuta los deep links del `data` del backend.
 */
export default function PushProvider({ children }) {
    const { status, user } = useAuth();
    const router = useRouter();
    const queryClient = useQueryClient();
    const url = Linking.useURL();
    const pendiente = useRef(null);
    const sesion = useRef({ status, user });
    sesion.current = { status, user };

    useContadorNotificaciones(status === "ready" && Boolean(user));

    const navegar = useCallback(
        (ruta) => {
            if (!ruta) return;
            const actual = sesion.current;
            if (actual.status !== "ready" || !actual.user) {
                pendiente.current = ruta;
                return;
            }
            pendiente.current = null;
            try {
                router.push(ruta);
            } catch {
                pendiente.current = ruta;
            }
        },
        [router]
    );

    useEffect(() => {
        let activo = true;

        unreadStore.setLoader(async () => {
            const respuesta = await notificacionesService.contador();
            return Number(respuesta?.sin_leer ?? 0);
        });
        configurarCanalAndroid();

        const quitarMensajes = suscribirseMensajesPrimerPlano(() => {
            queryClient.invalidateQueries({ queryKey: CLAVES.notificaciones });
            queryClient.invalidateQueries({ queryKey: CLAVES.contador });
        });
        const quitarAperturas = suscribirseAperturas((mensaje) => navegar(rutaDeNotificacion(mensaje)));

        notificacionInicial().then((mensaje) => {
            if (activo && mensaje) navegar(rutaDeNotificacion(mensaje));
        });

        const quitarSesion = onSessionCleared(() => {
            unreadStore.set(0);
            limpiarTokenFcm();
            queryClient.clear();
        });

        return () => {
            activo = false;
            quitarMensajes();
            quitarAperturas();
            quitarSesion();
        };
    }, [navegar, queryClient]);

    useEffect(() => {
        if (status !== "ready" || !user) return undefined;
        let activo = true;
        let cancelarRefresco = null;

        sincronizarTokenTrasLogin().then(() => {
            if (activo) return registrarRefrescoToken().then((cancelar) => { cancelarRefresco = cancelar; });
            return undefined;
        });

        if (pendiente.current) navegar(pendiente.current);

        return () => {
            activo = false;
            cancelarRefresco?.();
        };
    }, [status, user?.id, navegar]);

    useEffect(() => {
        const ruta = rutaSeguraDesdeUrl(url);
        if (ruta) navegar(ruta);
    }, [url, navegar]);

    return children;
}
