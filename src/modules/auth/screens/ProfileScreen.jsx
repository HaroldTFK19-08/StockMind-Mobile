import { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";
import { useFormik } from "formik";
import { Screen, Button, BottomSheet, TextField, useToast } from "@/shared/ui";
import { useMutation } from "@/shared/hooks";
import { COLORS } from "@/shared/theme";
import { useAuthAnimation } from "../hooks/useAuthAnimation";
import { useAuth } from "../AuthProvider";
import ConfirmarCerrarSesion from "../components/ConfirmarCerrarSesion";
import { portalDeUsuario } from "@/navigation/portals";
import PortalHeader from "@/navigation/PortalHeader";
import { perfilSchema } from "../validations/auth.schemas";
import { initials } from "@/shared/utils/text";

const VERDE_SENA = "#39A900";
const VERDE_SENA_LIGHT = "#55C52A";
const VERDE_SENA_DARK = "#2E8500";
const VERDE_OSCURO = "#0B3D18";
const VERDE_CLARO = "#EAF6E3";
const VERDE_SUAVE = "#D9EFCB";
const ROJO = "#DC2626";

const sombraSuave = {
    shadowColor: "#172117",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
};

const valoresPerfil = (user) => ({
    nombre: user?.nombre ?? "",
    correo: user?.correo ?? "",
    telefono: user?.telefono ?? "",
});

function OndaPerfil() {
    return (
        <View className="h-[120px]" style={{ overflow: "hidden" }}>
            <Svg viewBox="0 0 400 120" preserveAspectRatio="none" style={{ width: "100%", height: 120 }}>
                <Defs>
                    <LinearGradient id="ondaPrincipal" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0" stopColor={VERDE_SENA_LIGHT} />
                        <Stop offset="0.55" stopColor={VERDE_SENA} />
                        <Stop offset="1" stopColor={VERDE_SENA_DARK} />
                    </LinearGradient>
                    <LinearGradient id="ondaSuave" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0" stopColor={VERDE_CLARO} />
                        <Stop offset="1" stopColor={VERDE_SUAVE} />
                    </LinearGradient>
                </Defs>
                <Path d="M0,0 H400 V54 C330,54 292,86 220,84 C148,82 104,120 0,120 Z" fill="url(#ondaSuave)" />
                <Path d="M0,0 H400 V38 C326,38 284,70 212,68 C140,66 96,104 0,104 Z" fill="url(#ondaPrincipal)" />
                <Path d="M0,0 H400 V20 C330,20 292,46 220,46 C150,46 108,72 0,72 Z" fill="#FFFFFF" fillOpacity={0.12} />
            </Svg>
        </View>
    );
}

function FilaCuenta({ icon, title, subtitle, onPress, last = false }) {
    return (
        <>
            <Pressable
                onPress={onPress}
                accessibilityRole={onPress ? "button" : undefined}
                className="flex-row items-center py-3.5 active:opacity-70"
            >
                <View className="w-10 h-10 rounded-2xl bg-sena-soft items-center justify-center">
                    <Ionicons name={icon} size={19} color={VERDE_SENA} />
                </View>
                <View className="flex-1 ml-3">
                    <Text className="text-[15px] font-semibold text-gray-800">{title}</Text>
                    <Text className="text-xs text-gray-500 mt-0.5">{subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.gray400} />
            </Pressable>
            {last ? null : <View className="h-px bg-gray-100" />}
        </>
    );
}

export default function ProfileScreen() {
    const router = useRouter();
    const { user, updateProfile } = useAuth();
    const toast = useToast();
    const [confirmar, setConfirmar] = useState(false);
    const [editando, setEditando] = useState(false);
    const animationStyle = useAuthAnimation();
    const guardarPerfil = useMutation(updateProfile);
    const portal = portalDeUsuario(user);

    const nombre = user?.nombre ?? "Aprendiz Demo";
    const correo = user?.correo ?? "aprendiz@stockmind.test";
    const rol = user?.rolLabel ?? "Aprendiz";

    const formik = useFormik({
        initialValues: valoresPerfil(user),
        enableReinitialize: true,
        validationSchema: perfilSchema,
        onSubmit: async (values, helpers) => {
            const perfil = {
                nombre: values.nombre.trim(),
                correo: values.correo.trim().toLowerCase(),
                telefono: values.telefono.trim(),
            };
            try {
                await guardarPerfil.mutate(perfil);
                helpers.resetForm({ values: perfil });
                setEditando(false);
                toast.show("Perfil actualizado correctamente");
            } catch (error) {
                toast.show(error.message, "error");
            }
        },
    });

    const abrirEditor = () => {
        formik.resetForm({ values: valoresPerfil(user) });
        setEditando(true);
    };

    const cerrarEditor = () => {
        if (guardarPerfil.loading) return;
        formik.resetForm({ values: valoresPerfil(user) });
        setEditando(false);
    };

    const irNotificaciones = () => {
        if (portal?.notifications) router.push(portal.notifications);
    };

    return (
        <Screen animationStyle={animationStyle} className="bg-[#F5F5F5]">
            <PortalHeader showBack />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
                <OndaPerfil />

                <View className="mx-5 rounded-[28px] bg-white p-5" style={sombraSuave}>
                    <View className="flex-row items-center">
                        <View
                            style={{
                                width: 72,
                                height: 72,
                                borderRadius: 36,
                                backgroundColor: VERDE_CLARO,
                                borderWidth: 2,
                                borderStyle: "dashed",
                                borderColor: VERDE_SENA,
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <Text className="text-[24px] font-extrabold text-[#0B3D18]">
                                {initials(nombre)}
                            </Text>
                        </View>
                        <View className="flex-1 ml-4">
                            <Text className="text-[22px] font-extrabold text-[#0B3D18]">
                                {nombre}
                            </Text>
                            <Text className="text-sm text-gray-500 mt-1">{correo}</Text>
                            <View className="self-start rounded-full bg-sena-soft px-3 py-1 mt-2">
                                <Text className="text-xs font-bold text-[#0B3D18]">
                                    {rol}
                                </Text>
                            </View>
                        </View>
                    </View>

                    <Pressable
                        onPress={abrirEditor}
                        accessibilityRole="button"
                        style={{ backgroundColor: VERDE_OSCURO }}
                        className="mt-5 h-14 rounded-2xl flex-row items-center justify-center active:opacity-90"
                    >
                        <Ionicons name="create-outline" size={18} color="#FFFFFF" />
                        <Text className="text-base font-bold text-white ml-2">Editar perfil</Text>
                    </Pressable>
                </View>

                <View className="mx-5 mt-6">
                    <Text className="text-lg font-extrabold text-[#0B3D18] mb-3">
                        Mis roles
                    </Text>
                    <View className="rounded-[24px] bg-white px-4 py-3" style={sombraSuave}>
                        <View className="flex-row items-center">
                            <Ionicons name="person-outline" size={20} color={VERDE_SENA} />
                            <Text className="flex-1 ml-3 text-[15px] font-semibold text-gray-800">
                                {rol}
                            </Text>
                            <View className="rounded-full bg-sena-soft px-3 py-1">
                                <Text className="text-xs font-bold text-[#0B3D18]">
                                    Aprobado
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View className="mx-5 mt-6">
                    <Text className="text-lg font-extrabold text-[#0B3D18] mb-3">
                        Cuenta y preferencias
                    </Text>
                    <View className="rounded-[24px] bg-white px-4" style={sombraSuave}>
                        <FilaCuenta icon="lock-closed-outline" title="Seguridad" subtitle="Cambiar contraseña" />
                        <FilaCuenta
                            icon="notifications-outline"
                            title="Notificaciones"
                            subtitle="Gestionar avisos"
                            onPress={irNotificaciones}
                        />
                        <FilaCuenta icon="moon-outline" title="Apariencia" subtitle="Tema claro" />
                        <FilaCuenta
                            icon="information-circle-outline"
                            title="Acerca de StockMind"
                            subtitle="Versión y créditos"
                            onPress={() => router.push("/acerca")}
                            last
                        />
                    </View>
                </View>

                <Pressable
                    onPress={() => setConfirmar(true)}
                    accessibilityRole="button"
                    style={({ pressed }) => ({
                        borderColor: ROJO,
                        backgroundColor: pressed ? "#FFF1F1" : "#FFFFFF",
                        ...sombraSuave,
                        shadowColor: ROJO,
                        shadowOpacity: pressed ? 0.18 : 0.1,
                    })}
                    className="mx-5 mt-6 rounded-2xl border-2 px-4 py-3.5 active:scale-[0.99]"
                >
                    <View className="flex-row items-center">
                        <View
                            className="w-11 h-11 rounded-2xl items-center justify-center"
                            style={{ backgroundColor: "#FEE2E2" }}
                        >
                            <Ionicons name="log-out-outline" size={22} color={ROJO} />
                        </View>
                        <View className="flex-1 ml-3">
                            <Text style={{ color: ROJO }} className="text-base font-extrabold">
                                Cerrar sesión
                            </Text>
                            <Text className="text-xs text-gray-500 mt-0.5">
                                Salir de tu cuenta StockMind
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={ROJO} />
                    </View>
                </Pressable>
            </ScrollView>

            <ConfirmarCerrarSesion visible={confirmar} onClose={() => setConfirmar(false)} />

            <BottomSheet
                visible={editando}
                onClose={cerrarEditor}
                title="Editar perfil"
                subtitle="Actualiza tus datos de contacto"
                icon="person-outline"
                footer={
                    <>
                        <Button title="Guardar cambios" icon="save-outline" loading={guardarPerfil.loading} onPress={formik.handleSubmit} />
                        <Button title="Cancelar" variant="ghost" className="mt-2" disabled={guardarPerfil.loading} onPress={cerrarEditor} />
                    </>
                }
            >
                <TextField formik={formik} name="nombre" label="Nombre completo" icon="person-outline" placeholder="Tu nombre" autoComplete="name" />
                <TextField
                    formik={formik}
                    name="correo"
                    label="Correo electrónico"
                    icon="mail-outline"
                    placeholder="usuario@soy.sena.edu"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                />
                <TextField
                    formik={formik}
                    name="telefono"
                    label="Teléfono (opcional)"
                    icon="call-outline"
                    placeholder="Tu número de teléfono"
                    keyboardType="phone-pad"
                />
            </BottomSheet>
        </Screen>
    );
}
