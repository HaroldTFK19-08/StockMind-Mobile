import { QueryClient } from "@tanstack/react-query";

export const CLAVES = {
    notificaciones: ["notificaciones"] as const,
    contador: ["notificaciones", "contador"] as const,
    dispositivos: ["notificaciones", "dispositivos"] as const,
    estadoPush: ["notificaciones", "push", "configuracion"] as const,
};

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
});
