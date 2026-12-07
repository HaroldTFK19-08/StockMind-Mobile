import { useCallback, useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { CLAVES } from "@/core/queryClient";
import PortalHeader from "@/navigation/PortalHeader";
import { Button, Card, Screen, SectionTitle } from "@/shared/ui";
import { useToast } from "@/shared/ui";
import {
    activarPushTrasLogin,
    eliminarDispositivo,
    eliminarTodos,
    estadoPermiso,
    listarDispositivos,
    obtenerEstadoPush,
} from "../pushService";

/** Ajustes push del usuario: permiso, dispositivos y borrado. */
export default function ConfiguracionPushScreen() {
    const toast = useToast();
    const queryClient = useQueryClient();
    const [permiso, setPermiso] = useState(null);

    const dispositivos = useQuery({
        queryKey: CLAVES.dispositivos,
        queryFn: listarDispositivos,
    });
    const estado = useQuery({
        queryKey: CLAVES.estadoPush,
        queryFn: obtenerEstadoPush,
    });

    const refrescarPermiso = useCallback(() => {
        estadoPermiso().then(setPermiso).catch(() => setPermiso(false));
    }, []);

    useEffect(refrescarPermiso, [refrescarPermiso]);

    const activar = useMutation({
        mutationFn: async () => {
            const ok = await activarPushTrasLogin();
            if (!ok) throw new Error("No se pudo activar las notificaciones.");
            await queryClient.invalidateQueries({ queryKey: CLAVES.dispositivos });
            refrescarPermiso();
        },
        onError: (error) => toast.show(error.message, "error"),
    });

    const borrar = useMutation({
        mutationFn: ({ token, todos }) => (todos ? eliminarTodos() : eliminarDispositivo(token)),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: CLAVES.dispositivos }),
        onError: (error) => toast.show(error.message, "error"),
    });

    const confirmar = (todos, token) => {
        Alert.alert(
            todos ? "Eliminar todos" : "Eliminar dispositivo",
            todos
                ? "Este dispositivo dejará de recibir notificaciones push."
                : "¿Quieres desvincular este dispositivo?",
            [
                { text: "Cancelar", style: "cancel" },
                { text: "Eliminar", style: "destructive", onPress: () => borrar.mutate({ todos, token }) },
            ]
        );
    };

    return (
        <Screen>
            <PortalHeader title="Notificaciones push" showBack />
            <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
                <PageTitulo
                    permiso={permiso}
                    valido={estado.data?.valido ?? estado.data?.data?.valido}
                    projectId={estado.data?.project_id}
                />

                <View className="flex-row justify-end mb-4">
                    <Button
                        title={activar.isPending ? "Activando..." : "Activar/actualizar notificaciones"}
                        onPress={() => activar.mutate()}
                        disabled={activar.isPending}
                    />
                </View>

                <SectionTitle title="Dispositivos vinculados" />
                {dispositivos.isPending ? (
                    <Text className="text-gray-500">Cargando dispositivos...</Text>
                ) : dispositivos.error ? (
                    <Text className="text-red-600">{dispositivos.error.message}</Text>
                ) : dispositivos.data?.length === 0 ? (
                    <Card>
                        <Text className="text-gray-500">No tienes dispositivos vinculados.</Text>
                    </Card>
                ) : (
                    dispositivos.data?.map((dispositivo) => (
                        <Card key={dispositivo.id} className="mb-3 flex-row items-center">
                            <View className="w-10 h-10 rounded-2xl bg-sena-soft items-center justify-center">
                                <Ionicons name="phone-portrait-outline" size={20} color="#39A900" />
                            </View>
                            <View className="flex-1 ml-3">
                                <Text className="font-semibold text-gray-800">{dispositivo.token_preview}</Text>
                                <Text className="text-xs text-gray-400 mt-0.5">
                                    {dispositivo.plataforma ?? "Dispositivo"} ·{" "}
                                    {dispositivo.created_at
                                        ? new Date(dispositivo.created_at).toLocaleDateString()
                                        : "Vinculado"}
                                </Text>
                            </View>
                            <Pressable
                                onPress={() => confirmar(false, dispositivo.token ?? dispositivo.token_preview)}
                                disabled={borrar.isPending}
                                hitSlop={8}
                            >
                                <Ionicons name="trash-outline" size={20} color="#EF4444" />
                            </Pressable>
                        </Card>
                    ))
                )}

                {dispositivos.data?.length ? (
                    <View className="mt-2">
                        <Button
                            title={borrar.isPending ? "Eliminando..." : "Eliminar todos los dispositivos"}
                            variant="danger"
                            onPress={() => confirmar(true)}
                            disabled={borrar.isPending}
                        />
                    </View>
                ) : null}
            </ScrollView>
        </Screen>
    );
}

function PageTitulo({ permiso, valido, projectId }) {
    return (
        <Card className="mb-5">
            <Text className="text-lg font-bold text-gray-900">Notificaciones push</Text>
            <Text className="text-sm text-gray-500 mt-1">
                Recibe avisos de movimientos, asignaciones y cambios de stock incluso cuando la app esté cerrada.
            </Text>
            <View className="flex-row items-center mt-3">
                <Ionicons
                    name={permiso ? "checkmark-circle" : "alert-circle-outline"}
                    size={18}
                    color={permiso ? "#39A900" : "#F59E0B"}
                />
                <Text className={`ml-2 text-sm ${permiso ? "text-sena" : "text-amber-600"}`}>
                    {permiso ? "Permiso concedido" : "Permiso pendiente"}
                </Text>
            </View>
            {valido !== undefined ? (
                <Text className={`text-xs mt-2 ${valido ? "text-sena" : "text-red-600"}`}>
                    {valido ? `Servidor FCM configurado (${projectId ?? "stockmind-90038"})` : "El servidor push no está configurado."}
                </Text>
            ) : null}
        </Card>
    );
}
