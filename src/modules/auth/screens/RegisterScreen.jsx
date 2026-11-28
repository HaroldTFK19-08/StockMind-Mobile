import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useFormik } from "formik";
import { Ionicons } from "@expo/vector-icons";
import { Button, TextField, useToast } from "@/shared/ui";
import { COLORS } from "@/shared/theme";
import { useAuthAnimation } from "../hooks/useAuthAnimation";
import AuthBackground from "../components/AuthBackground";
import { useAuth } from "../AuthProvider";
import { datosRegistroSchema, rolesRegistroSchema } from "../validations/auth.schemas";
import { ROLES_REGISTRO } from "../roles";

function RolChip({ opcion, activo, onPress }) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: activo }}
            className={`min-h-[76px] px-5 py-4 rounded-2xl border-2 flex-row items-center gap-4 ${
                activo ? "bg-sena-soft border-sena" : "bg-white/90 border-gray-200"
            }`}
        >
            <View className={`w-11 h-11 rounded-xl items-center justify-center ${
                activo ? "bg-sena" : "bg-gray-100"
            }`}>
                <Ionicons
                    name={activo ? "checkmark-circle" : "person-outline"}
                    size={23}
                    color={activo ? COLORS.white : COLORS.gray500}
                />
            </View>
            <View className="flex-1">
                <Text className={`text-base font-bold ${activo ? "text-sena-dark" : "text-gray-700"}`}>
                    {opcion.label}
                </Text>
                <Text className="text-gray-400 text-xs mt-1">
                    {activo ? "Rol seleccionado" : "Toca para seleccionar"}
                </Text>
            </View>
            <Ionicons
                name={activo ? "checkmark-circle" : "ellipse-outline"}
                size={23}
                color={activo ? COLORS.primary : COLORS.gray400}
            />
        </Pressable>
    );
}

/** Registro en dos pasos: primero los datos, al final el rol en el SENA. */
export default function RegisterScreen() {
    const router = useRouter();
    const toast = useToast();
    const { register } = useAuth();
    const [paso, setPaso] = useState(1);
    const [serverError, setServerError] = useState(null);
    const animationStyle = useAuthAnimation();

    const formik = useFormik({
        initialValues: {
            nombre: "",
            documento: "",
            correo: "",
            contrasena: "",
            confirmarContrasena: "",
            roles: [],
        },
        validationSchema: paso === 1 ? datosRegistroSchema : rolesRegistroSchema,
        onSubmit: async (values) => {
            setServerError(null);
            if (paso === 1) {
                setPaso(2);
                return;
            }
            try {
                await register(values);
                router.replace("/auth/pendiente");
            } catch (error) {
                setServerError(error.message);
            }
        },
    });

    const alternarRol = (rol) => {
        const actuales = formik.values.roles;
        formik.setFieldValue(
            "roles",
            actuales.includes(rol) ? actuales.filter((r) => r !== rol) : [...actuales, rol]
        );
        formik.setFieldTouched("roles", true, false);
    };

    return (
        <AuthBackground showBrand={false} animationStyle={animationStyle}>
            <View className="flex-row items-center justify-between mb-5">
                <Pressable
                    onPress={() => (paso === 1 ? router.back() : setPaso(1))}
                    hitSlop={10}
                    accessibilityLabel="Volver"
                    className="w-11 h-11 rounded-2xl bg-white/90 items-center justify-center"
                >
                    <Ionicons name="arrow-back" size={22} color={COLORS.gray700} />
                </Pressable>
                <View className="flex-row items-center gap-2">
                    <View className={`h-2 w-10 rounded-full ${paso === 1 ? "bg-sena" : "bg-white/50"}`} />
                    <View className={`h-2 w-10 rounded-full ${paso === 2 ? "bg-sena" : "bg-white/50"}`} />
                </View>
                <Text className="text-white text-xs font-bold">0{paso}/02</Text>
            </View>

            <View className="bg-white rounded-[30px] p-5 shadow-xl">
                <View className="items-center mb-5">
                    <View className="w-16 h-16 rounded-2xl bg-sena-soft items-center justify-center mb-3">
                        <Ionicons
                            name={paso === 1 ? "person-add-outline" : "people-outline"}
                            size={31}
                            color={COLORS.primary}
                        />
                    </View>
                    <Text className="text-ink text-2xl font-extrabold text-center">
                        {paso === 1 ? "¡Únete a StockMind!" : "¿En el SENA eres…?"}
                    </Text>
                    <Text className="text-gray-500 text-sm text-center mt-2 leading-5">
                        {paso === 1
                            ? "Crea tu cuenta y comienza a gestionar tus recursos fácilmente."
                            : "Selecciona el rol o los roles que desempeñas dentro del SENA."}
                    </Text>
                </View>

                <View className="flex-row items-center gap-2 mb-5">
                    <View className={`flex-1 h-1.5 rounded-full ${paso >= 1 ? "bg-sena" : "bg-gray-200"}`} />
                    <View className={`flex-1 h-1.5 rounded-full ${paso >= 2 ? "bg-sena" : "bg-gray-200"}`} />
                </View>

                {serverError ? (
                    <View className="flex-row items-center bg-red-50 border border-red-100 rounded-2xl p-3 mb-4">
                        <Ionicons name="alert-circle" size={20} color={COLORS.danger} />
                        <Text className="flex-1 text-red-600 text-sm ml-2">{serverError}</Text>
                    </View>
                ) : null}

                {paso === 1 ? (
                    <>
                        <Text className="text-gray-700 text-sm font-bold mb-3">Información personal</Text>
                        <TextField
                            formik={formik}
                            name="nombre"
                            label="Nombre completo"
                            icon="person-outline"
                            placeholder="Ej: Laura Martínez"
                            autoComplete="name"
                        />
                        <TextField
                            formik={formik}
                            name="documento"
                            label="Documento"
                            icon="card-outline"
                            placeholder="Número de documento"
                            keyboardType="number-pad"
                        />
                        <TextField
                            formik={formik}
                            name="correo"
                            label="Correo electrónico"
                            icon="mail-outline"
                            placeholder="usuario@soy.sena.edu"
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                        <TextField
                            formik={formik}
                            name="contrasena"
                            label="Contraseña"
                            icon="lock-closed-outline"
                            placeholder="Mínimo 6 caracteres"
                            secureTextEntry
                        />
                        <TextField
                            formik={formik}
                            name="confirmarContrasena"
                            label="Confirmar contraseña"
                            icon="checkmark-circle-outline"
                            placeholder="Repite la contraseña"
                            secureTextEntry
                        />
                    </>
                ) : (
                    <View className="mb-2">
                        <Text className="text-gray-700 text-sm font-bold mb-1">
                            Selecciona una o varias opciones
                        </Text>
                        <Text className="text-gray-400 text-xs mb-4">
                            Puedes elegir más de un rol.
                        </Text>
                        <View className="gap-3">
                            {ROLES_REGISTRO.map((opcion) => (
                                <RolChip
                                    key={opcion.value}
                                    opcion={opcion}
                                    activo={formik.values.roles.includes(opcion.value)}
                                    onPress={() => alternarRol(opcion.value)}
                                />
                            ))}
                        </View>
                        {formik.touched.roles && formik.errors.roles ? (
                            <Text className="text-red-500 text-xs mt-2 ml-1">{formik.errors.roles}</Text>
                        ) : null}
                    </View>
                )}

                <Button
                    title={paso === 1 ? "Continuar" : "Crear cuenta"}
                    icon={paso === 1 ? "arrow-forward-outline" : "person-add-outline"}
                    loading={formik.isSubmitting}
                    onPress={formik.handleSubmit}
                    className="mt-4"
                />

                <View className="flex-row items-center justify-center mt-5">
                    <Text className="text-gray-500 text-sm">¿Ya tienes cuenta?</Text>
                    <Pressable onPress={() => router.replace("/auth/login")} hitSlop={8}>
                        <Text className="text-sena font-bold text-sm ml-1.5">Inicia sesión</Text>
                    </Pressable>
                </View>
            </View>

            <View className="items-center mt-5 mb-2">
                <View className="flex-row items-center gap-1.5">
                    <Ionicons name="shield-checkmark-outline" size={14} color={COLORS.white} />
                    <Text className="text-white/80 text-xs font-medium">
                        Tus datos están protegidos
                    </Text>
                </View>
                <Text className="text-white/60 text-[10px] mt-2">
                    STOCKMIND · GESTIÓN INTELIGENTE DE INVENTARIO
                </Text>
            </View>
        </AuthBackground>
    );
}
