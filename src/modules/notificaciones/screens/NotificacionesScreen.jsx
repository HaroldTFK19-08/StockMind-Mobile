import { useMemo } from "react";
import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";

import PortalHeader from "@/navigation/PortalHeader";
import { Screen, PageHero, ResourceList } from "@/shared/ui";
import { useNotificacionesAnimation } from "../hooks/useNotificacionesAnimation";
import { useMarcarNotificaciones, useNotificaciones } from "../hooks/useNotificaciones";
import { rutaDeNotificacion } from "../deepLinks";
import NotificacionItem from "../components/NotificacionItem";

/** Centro de notificaciones: listado paginado, no leídas y navegación por tipo. */
export default function NotificacionesScreen() {
    const router = useRouter();
    const animationStyle = useNotificacionesAnimation();
    const consulta = useNotificaciones();
    const { marcarLeida, marcarTodas } = useMarcarNotificaciones();

    const abrir = async (notificacion) => {
        if (!notificacion.leida) {
            try {
                await marcarLeida.mutateAsync(notificacion.id);
            } catch {
                // La navegación no depende de que el POST de lectura funcione.
            }
        }
        const destino = rutaDeNotificacion(notificacion);
        if (destino) router.push(destino);
    };

    const recurso = useMemo(
        () => ({
            data: consulta.notificaciones,
            loading: consulta.isPending,
            error: consulta.error,
            refreshing: consulta.isRefetching,
            refresh: consulta.refetch,
            reload: consulta.refetch,
        }),
        [consulta]
    );

    return (
        <Screen animationStyle={animationStyle}>
            <PortalHeader showBack />
            <PageHero
                title="Notificaciones"
                subtitle={consulta.sinLeer ? `Tienes ${consulta.sinLeer} sin leer` : "Estás al día con tus notificaciones"}
                compact
            />
            <ResourceList
                resource={recurso}
                empty={{
                    icon: "notifications-off-outline",
                    title: "Sin notificaciones",
                    message: "Aquí verás las novedades del inventario.",
                }}
                ListHeaderComponent={
                    consulta.sinLeer ? (
                        <View className="flex-row justify-end mb-3">
                            <Pressable
                                onPress={() => marcarTodas.mutate()}
                                disabled={marcarTodas.isPending}
                                hitSlop={8}
                            >
                                <Text className="text-sena font-semibold">
                                    {marcarTodas.isPending ? "Marcando..." : "Marcar todas como leídas"}
                                </Text>
                            </Pressable>
                        </View>
                    ) : null
                }
                ListFooterComponent={
                    consulta.hasNextPage ? (
                        <Pressable
                            onPress={() => consulta.fetchNextPage()}
                            disabled={consulta.isFetchingNextPage}
                            className="mt-4 py-3 items-center"
                        >
                            <Text className="text-sena font-semibold">
                                {consulta.isFetchingNextPage ? "Cargando..." : "Cargar más"}
                            </Text>
                        </Pressable>
                    ) : null
                }
                renderItem={({ item }) => <NotificacionItem notificacion={item} onPress={() => abrir(item)} />}
            />
        </Screen>
    );
}
