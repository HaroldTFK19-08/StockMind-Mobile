
import { useState } from "react";
import { View, Text, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useFormik } from "formik";
import { Ionicons } from "@expo/vector-icons";

import { Button, Card, TextField } from "@/shared/ui";
import { COLORS, LOGO_COLOR } from "@/shared/theme";

import { useAuthAnimation } from "../hooks/useAuthAnimation";
import AuthBackground from "../components/AuthBackground";
import { TEST_CREDENTIALS } from "../auth.service";
import { useAuth } from "../AuthProvider";
import { loginSchema } from "../validations/auth.schemas";
import { ROLE_LABELS } from "../roles";

export default function LoginScreen() {
    const router = useRouter();
    const { login } = useAuth();

    const [serverError, setServerError] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const animationStyle = useAuthAnimation();

    // Configuración de Formik
    const formik = useFormik({
        initialValues: {
            correo: "",
            contrasena: "",
        },

        validationSchema: loginSchema,

        onSubmit: async (values) => {
            setServerError(null);

            try {
                await login(values);
                // La navegación se realiza desde el sistema de rutas protegidas.
            } catch (error) {
                setServerError(
                    error?.message || "No fue posible iniciar sesión."
                );
            }
        },
    });

    // Google: pendiente de conectar con OAuth
    const handleGoogleLogin = () => {
        Alert.alert(
            "Iniciar con Google",
            "La autenticación con Google estará disponible cuando se configure la integración OAuth de StockMind."
        );
    };

    // Recuperación de contraseña
    const handleForgotPassword = () => {
        Alert.alert(
            "Recuperar contraseña",
            "La recuperación de contraseña todavía necesita conectarse con el servidor."
        );
    };

    return (
        <AuthBackground animationStyle={animationStyle}>
            <View className="flex-1">

                {/* =================================
                    1. ENCABEZADO
                ================================== */}

                <View className="flex-row items-center justify-between mb-7">

                    <Pressable
                        onPress={() => router.back()}
                        hitSlop={10}
                        className="h-10 w-10 items-center justify-center rounded-full bg-sena-soft"
                        accessibilityLabel="Volver"
                    >
                        <Ionicons
                            name="arrow-back"
                            size={20}
                            color={COLORS.primaryDark}
                        />
                    </Pressable>

                    <View className="flex-row items-center">
                        <View className="h-9 w-9 items-center justify-center rounded-xl bg-sena-dark">
                            <Ionicons
                                name="cube"
                                size={21}
                                color={COLORS.white}
                            />
                        </View>

                        <Text className="ml-2 text-base font-extrabold text-ink">
                            StockMind
                        </Text>
                    </View>

                    <View className="rounded-full bg-sena-soft px-3 py-1.5">
                        <Text className="text-[10px] font-bold text-sena-dark">
                            SENA
                        </Text>
                    </View>
                </View>

                {/* =================================
                    2. TÍTULO Y DESCRIPCIÓN
                ================================== */}

                <View className="mb-7">
                    <View className="mb-3 h-12 w-12 items-center justify-center rounded-2xl bg-sena-soft">
                        <Ionicons
                            name="person-outline"
                            size={25}
                            color={COLORS.primaryDark}
                        />
                    </View>

                    <Text className="text-[28px] font-extrabold leading-9 text-ink">
                        ¡Qué bueno{"\n"}tenerte de vuelta!
                    </Text>

                    <Text className="mt-2 text-sm leading-5 text-gray-500">
                        Inicia sesión para continuar administrando tus
                        equipos y ambientes SENA.
                    </Text>
                </View>

                {/* =================================
                    3. ERROR DEL SERVIDOR
                ================================== */}

                {serverError ? (
                    <View className="mb-4 flex-row items-center rounded-2xl border border-red-100 bg-red-50 p-3">
                        <Ionicons
                            name="alert-circle-outline"
                            size={20}
                            color={COLORS.danger}
                        />

                        <Text className="ml-2 flex-1 text-sm text-red-600">
                            {serverError}
                        </Text>
                    </View>
                ) : null}

                {/* =================================
                    4. FORMULARIO
                ================================== */}

                <View className="gap-1">

                    {/* Correo */}
                    <TextField
                        formik={formik}
                        name="correo"
                        label="Correo electrónico"
                        icon="mail-outline"
                        placeholder="usuario@soy.sena.edu"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoComplete="email"
                        textContentType="emailAddress"
                    />

                    {/* Contraseña */}
                    <TextField
                        formik={formik}
                        name="contrasena"
                        label="Contraseña"
                        icon="lock-closed-outline"
                        placeholder="Ingresa tu contraseña"
                        secureTextEntry={!showPassword}
                        autoComplete="password"
                        textContentType="password"
                        returnKeyType="go"
                        onSubmitEditing={formik.handleSubmit}
                    />

                    {/* Mostrar / ocultar contraseña */}
                    <Pressable
                        onPress={() => setShowPassword(!showPassword)}
                        className="mb-2 mt-1 flex-row items-center self-end"
                        hitSlop={8}
                    >
                        <Ionicons
                            name={
                                showPassword
                                    ? "eye-off-outline"
                                    : "eye-outline"
                            }
                            size={16}
                            color={COLORS.gray500}
                        />

                        <Text className="ml-1.5 text-xs font-medium text-gray-500">
                            {showPassword
                                ? "Ocultar contraseña"
                                : "Mostrar contraseña"}
                        </Text>
                    </Pressable>
                </View>

                {/* =================================
                    5. RECORDAR Y RECUPERAR
                ================================== */}

                <View className="mb-5 mt-2 flex-row items-center justify-between">

                    <Pressable
                        onPress={() => setRememberMe(!rememberMe)}
                        className="flex-row items-center"
                        accessibilityRole="checkbox"
                        accessibilityState={{ checked: rememberMe }}
                    >
                        <View
                            className={`h-[18px] w-[18px] items-center justify-center rounded border ${
                                rememberMe
                                    ? "border-sena bg-sena"
                                    : "border-gray-300 bg-white"
                            }`}
                        >
                            {rememberMe && (
                                <Ionicons
                                    name="checkmark"
                                    size={13}
                                    color={COLORS.white}
                                />
                            )}
                        </View>

                        <Text className="ml-2 text-xs text-gray-600">
                            Recordarme
                        </Text>
                    </Pressable>

                    <Pressable
                        onPress={handleForgotPassword}
                        hitSlop={8}
                    >
                        <Text className="text-xs font-bold text-sena-dark">
                            ¿Olvidaste tu contraseña?
                        </Text>
                    </Pressable>
                </View>

                {/* =================================
                    6. BOTÓN INICIAR SESIÓN
                ================================== */}

                <Button
                    title="Iniciar sesión"
                    icon="log-in-outline"
                    loading={formik.isSubmitting}
                    onPress={formik.handleSubmit}
                    className="mt-1"
                />

                {/* =================================
                    7. SEPARADOR
                ================================== */}

                <View className="my-5 flex-row items-center">
                    <View className="h-px flex-1 bg-gray-200" />

                    <Text className="mx-4 text-xs font-medium text-gray-400">
                        O continúa con
                    </Text>

                    <View className="h-px flex-1 bg-gray-200" />
                </View>

                {/* =================================
                    8. INICIAR CON GOOGLE
                ================================== */}

                <Pressable
                    onPress={handleGoogleLogin}
                    className="h-12 flex-row items-center justify-center rounded-2xl border border-gray-200 bg-white"
                >
                    <View className="h-6 w-6 items-center justify-center rounded-full border border-gray-200">
                        <Text className="text-base font-extrabold text-[#4285F4]">
                            G
                        </Text>
                    </View>

                    <Text className="ml-3 text-sm font-bold text-gray-700">
                        Continuar con Google
                    </Text>
                </Pressable>

                {/* =================================
                    9. CUENTAS DE PRUEBA
                ================================== */}

                <Card className="mt-6 rounded-2xl border border-sena-soft bg-surface p-4">
                    <View className="flex-row items-center">
                        <View className="h-9 w-9 items-center justify-center rounded-xl bg-sena-soft">
                            <Ionicons
                                name="flask-outline"
                                size={19}
                                color={COLORS.primaryDark}
                            />
                        </View>

                        <View className="ml-2 flex-1">
                            <Text className="text-sm font-extrabold text-ink">
                                Cuentas de prueba
                            </Text>

                            <Text className="text-[10px] text-gray-500">
                                Selecciona un rol para cargar sus credenciales.
                            </Text>
                        </View>
                    </View>

                    {TEST_CREDENTIALS.map((credential) => (
                        <Pressable
                            key={credential.rol}
                            onPress={() =>
                                formik.setValues({
                                    correo: credential.correo,
                                    contrasena: credential.contrasena,
                                })
                            }
                            className="mt-3 flex-row items-center border-t border-gray-200 py-3"
                            accessibilityRole="button"
                            accessibilityLabel={`Usar cuenta demo de ${ROLE_LABELS[credential.rol]}`}
                        >
                            <View className="h-8 w-8 items-center justify-center rounded-full bg-white">
                                <Ionicons
                                    name="person-outline"
                                    size={16}
                                    color={COLORS.primaryDark}
                                />
                            </View>

                            <View className="ml-2 flex-1">
                                <Text className="text-xs font-bold text-gray-700">
                                    {ROLE_LABELS[credential.rol]}
                                </Text>

                                <Text
                                    className="mt-0.5 text-[10px] text-gray-500"
                                    numberOfLines={1}
                                >
                                    {credential.correo}
                                </Text>
                            </View>

                            <Ionicons
                                name="arrow-down-circle-outline"
                                size={19}
                                color={COLORS.primary}
                            />
                        </Pressable>
                    ))}
                </Card>

                {/* =================================
                    10. REGISTRO
                ================================== */}

                <View className="mb-4 mt-6 flex-row items-center justify-center">
                    <Text className="text-sm text-gray-500">
                        ¿No tienes una cuenta?
                    </Text>

                    <Pressable
                        onPress={() => router.replace("/auth/register")}
                        hitSlop={8}
                    >
                        <Text className="ml-1.5 text-sm font-extrabold text-sena-dark">
                            Regístrate
                        </Text>
                    </Pressable>
                </View>

                {/* =================================
                    11. PIE DE PÁGINA
                ================================== */}

                <View className="mb-2 flex-row items-center justify-center">
                    <Ionicons
                        name="shield-checkmark-outline"
                        size={13}
                        color={COLORS.gray400}
                    />

                    <Text className="ml-1.5 text-[10px] text-gray-400">
                        Plataforma segura del SENA · Popayán
                    </Text>
                </View>

            </View>
        </AuthBackground>
    );
}
