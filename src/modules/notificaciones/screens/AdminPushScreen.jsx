import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useMutation, useQuery } from "@tanstack/react-query";

import { CLAVES } from "@/core/queryClient";
import { useAuth, esAdministrador } from "@/modules/auth";
import { usuariosService } from "@/modules/usuarios/usuarios.service";
import PortalHeader from "@/navigation/PortalHeader";
import { Button, Card, ChipSelect, Screen, SectionTitle, TextField } from "@/shared/ui";
import { useToast } from "@/shared/ui";
import { obtenerEstadoPush, enviarPush, enviarPushAUsuario, enviarPushMultiples } from "../pushService";

const MODOS = [
    { label: "Token", value: "token" },
    { label: "Usuario", value: "usuario" },
    { label: "Varios tokens", value: "multiples" },
];

/** Panel Admin: estado del servidor y envío por token, usuario o varios tokens. */
export default function AdminPushScreen() {
    const { user } = useAuth();
    const toast = useToast();
    const [modo, setModo] = useState("token");
    const [form, setForm] = useState({ titulo: "", cuerpo: "", url: "", token: "", user_id: "", tokens: "" });

    const estado = useQuery({ queryKey: CLAVES.estadoPush, queryFn: obtenerEstadoPush, enabled: esAdministrador(user) });
    const usuarios = useQuery({
        queryKey: ["usuarios"],
        queryFn: () => usuariosService.list(),
        enabled: esAdministrador(user) && modo === "usuario",
    });

    const enviar = useMutation({
        mutationFn: () => {
            const data = {};
            if (form.url.trim()) data.url = form.url.trim();
            const base = { titulo: form.titulo.trim(), cuerpo: form.cuerpo.trim(), data };
            if (modo === "token") return enviarPush({ ...base, token: form.token.trim() });
            if (modo === "usuario") return enviarPushAUsuario({ ...base, user_id: Number(form.user_id) || form.user_id });
            return enviarPushMultiples({ ...base, tokens: form.tokens.split(/[\n,]+/).map((t) => t.trim()).filter(Boolean) });
        },
        onSuccess: (resultado) => {
            const enviados = resultado?.enviados ?? (resultado?.name ? 1 : 0);
            toast.show(`Enviados: ${enviados}, fallidos: ${resultado?.fallidos ?? 0}`);
            setForm((f) => ({ ...f, token: "", tokens: "" }));
        },
        onError: (error) => toast.show(error.message, "error"),
    });

    if (!esAdministrador(user)) {
        return (
            <Screen>
                <PortalHeader title="Envío push" showBack />
                <Card className="m-4">
                    <Text className="text-gray-600">Solo los administradores pueden enviar notificaciones push.</Text>
                </Card>
            </Screen>
        );
    }

    const campo = (clave, label, props = {}) => (
        <TextField
            label={label}
            value={form[clave]}
            onChangeText={(texto) => setForm((f) => ({ ...f, [clave]: texto }))}
            {...props}
        />
    );

    return (
        <Screen>
            <PortalHeader title="Envío push" showBack />
            <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
                <Card className="mb-5">
                    <Text className="text-lg font-bold text-gray-900">Estado del servidor</Text>
                    <Text className={`text-sm mt-1 ${estado.data?.valido ? "text-sena" : "text-amber-600"}`}>
                        {estado.isPending
                            ? "Consultando..."
                            : estado.data?.valido
                                ? `FCM listo (${estado.data?.project_id ?? "stockmind-90038"})`
                                : "FCM no disponible"}
                    </Text>
                </Card>

                <SectionTitle title="Nueva notificación" />
                <Card>
                    <ChipSelect value={modo} onChange={setModo} options={MODOS} />
                    <View className="h-3" />
                    {campo("titulo", "Título", { placeholder: "Título del aviso" })}
                    {campo("cuerpo", "Cuerpo", { placeholder: "Mensaje", multiline: true })}
                    {campo("url", "URL (opcional)", { placeholder: "https://..." })}

                    {modo === "token" ? campo("token", "Token FCM", { placeholder: "Token del dispositivo" }) : null}
                    {modo === "multiples" ? campo("tokens", "Tokens (uno por línea)", { placeholder: "Token 1\nToken 2", multiline: true }) : null}
                    {modo === "usuario" ? (
                        <View>
                            <Text className="text-sm text-gray-500 mb-2">
                                {usuarios.data?.length ?? 0} usuarios disponibles
                            </Text>
                            {campo("user_id", "ID del usuario", { placeholder: "Ej. 12", keyboardType: "numeric" })}
                            <View className="flex-row flex-wrap mt-2">
                                {(usuarios.data ?? []).slice(0, 8).map((u) => (
                                    <Pressable
                                        key={u.id}
                                        onPress={() => setForm((f) => ({ ...f, user_id: String(u.id) }))}
                                        className="bg-gray-100 rounded-full px-3 py-1.5 mr-2 mb-2"
                                    >
                                        <Text className="text-xs text-gray-700">{u.nombre ?? u.email} (#{u.id})</Text>
                                    </Pressable>
                                ))}
                            </View>
                        </View>
                    ) : null}

                    <View className="mt-4">
                        <Button
                            title={enviar.isPending ? "Enviando..." : "Enviar notificación"}
                            onPress={() => enviar.mutate()}
                            disabled={enviar.isPending || !form.titulo.trim() || !form.cuerpo.trim()}
                        />
                    </View>
                </Card>
            </ScrollView>
        </Screen>
    );
}
