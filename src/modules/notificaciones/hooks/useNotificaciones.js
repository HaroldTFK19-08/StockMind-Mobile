import { useCallback, useEffect, useMemo } from "react";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { CLAVES } from "@/core/queryClient";
import { notificacionesService } from "../notificacionesService";
import { unreadStore } from "../notificaciones.store";

/** Lista paginada del centro de notificaciones. */
export function useNotificaciones() {
    const query = useInfiniteQuery({
        queryKey: CLAVES.notificaciones,
        initialPageParam: 1,
        queryFn: ({ pageParam }) => notificacionesService.listar(pageParam),
        getNextPageParam: (ultima) =>
            ultima?.current_page && ultima.current_page < (ultima.last_page ?? 1)
                ? ultima.current_page + 1
                : undefined,
    });

    const notificaciones = useMemo(
        () => query.data?.pages?.flatMap((pagina) => pagina?.data ?? []) ?? [],
        [query.data]
    );
    const sinLeer = useMemo(
        () => notificaciones.filter((notificacion) => !notificacion.leida).length,
        [notificaciones]
    );

    return { ...query, notificaciones, sinLeer };
}

/** Contador global de no leídas; sincroniza la campana con el backend. */
export function useContadorNotificaciones(enabled = true) {
    const query = useQuery({
        queryKey: CLAVES.contador,
        queryFn: async () => {
            const respuesta = await notificacionesService.contador();
            return Number(respuesta?.sin_leer ?? 0);
        },
        enabled,
    });

    useEffect(() => {
        if (query.data !== undefined) unreadStore.set(query.data);
    }, [query.data]);

    return query;
}

export function useMarcarNotificaciones() {
    const queryClient = useQueryClient();

    const invalidar = useCallback(() => {
        queryClient.invalidateQueries({ queryKey: CLAVES.notificaciones });
        queryClient.invalidateQueries({ queryKey: CLAVES.contador });
    }, [queryClient]);

    const marcarLeida = useMutation({
        mutationFn: (id) => notificacionesService.marcarLeida(id),
        onMutate: async (id) => {
            await queryClient.cancelQueries({ queryKey: CLAVES.notificaciones });
            const anterior = queryClient.getQueryData(CLAVES.notificaciones);
            queryClient.setQueryData(CLAVES.notificaciones, (viejo) => ({
                ...viejo,
                pages: (viejo?.pages ?? []).map((pagina) => ({
                    ...pagina,
                    data: (pagina?.data ?? []).map((n) =>
                        String(n.id) === String(id) ? { ...n, leida: true } : n
                    ),
                })),
            }));
            unreadStore.set(Math.max(0, (unreadStore.get() ?? 1) - 1));
            return anterior;
        },
        onError: (_error, _id, contexto) => {
            if (contexto) queryClient.setQueryData(CLAVES.notificaciones, contexto);
            invalidar();
        },
        onSettled: invalidar,
    });

    const marcarTodas = useMutation({
        mutationFn: () => notificacionesService.marcarTodas(),
        onSuccess: () => {
            unreadStore.set(0);
            invalidar();
        },
    });

    return { marcarLeida, marcarTodas, invalidar };
}
