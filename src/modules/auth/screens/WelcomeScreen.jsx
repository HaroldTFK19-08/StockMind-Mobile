
import { Animated, Image, ScrollView, Text, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { COLORS, LOGO_BLANCO } from "@/shared/theme";
import { useAuthAnimation } from "../hooks/useAuthAnimation";

const BENEFICIOS = [
    {
        icon: "cube-outline",
        texto: "Controla el inventario\nde cada ambiente",
    },
    {
        icon: "swap-horizontal-outline",
        texto: "Registra asignaciones\ny traslados",
    },
    {
        icon: "notifications-outline",
        texto: "Reporta novedades\nen segundos",
    },
];

export default function WelcomeScreen() {
    const router = useRouter();
    const animationStyle = useAuthAnimation();

    return (
        <SafeAreaView className="flex-1 bg-surface" edges={["top", "bottom"]}>
            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    flexGrow: 1,
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                }}
            >
                <Animated.View
                    style={[
                        animationStyle,
                        {
                            flexGrow: 1,
                            justifyContent: "space-between",
                            shadowColor: "#174D3C",
                            shadowOffset: { width: 0, height: 8 },
                            shadowOpacity: 0.08,
                            shadowRadius: 20,
                            elevation: 5,
                        },
                    ]}
                    className="w-full rounded-[34px] bg-white px-5 py-6"
                >
                    {/* =================================
                        1. ENCABEZADO
                    ================================== */}

                    <View className="flex-row items-center">
                        <View className="h-10 w-10 items-center justify-center rounded-xl bg-sena-dark">
                            <Image
                                source={LOGO_BLANCO}
                                resizeMode="contain"
                                style={{ width: 29, height: 29 }}
                            />
                        </View>

                        <Text className="ml-2 text-[16px] font-extrabold tracking-tight text-ink">
                            StockMind
                        </Text>

                        <View className="ml-2 rounded-full bg-sena-soft px-2 py-1">
                            <Text className="text-[9px] font-bold text-sena-dark">
                                SENA
                            </Text>
                        </View>

                        <View className="ml-auto flex-row items-center opacity-20">
                            <Ionicons
                                name="cube-outline"
                                size={29}
                                color={COLORS.primaryDark}
                            />
                            <Ionicons
                                name="cube-outline"
                                size={21}
                                color={COLORS.primaryDark}
                                style={{ marginLeft: 3 }}
                            />
                        </View>
                    </View>

                    {/* =================================
                        2. TÍTULO
                    ================================== */}

                    <View className="mt-5">
                        <Text className="text-[35px] font-extrabold leading-[31px] tracking-tight text-ink">
                            Tu inventario SENA
                        </Text>

                        <Text className="text-[30px] font-extrabold leading-[31px] tracking-tight text-sena-dark">
                            bajo control.
                        </Text>
                    </View>

                    {/* =================================
                        3. ILUSTRACIÓN
                    ================================== */}

                    <View className="mt-2 h-[190px] w-full items-center justify-center">

                        {/* Sombra inferior */}
                        <View className="absolute bottom-2 h-12 w-[95%] rounded-full bg-sena-soft" />

                        {/* Tableta */}
                        <View
                            className="absolute left-[8%] top-6 h-[137px] w-[51%] rounded-[17px] bg-[#465456] p-[6px]"
                            style={{
                                transform: [{ rotate: "-7deg" }],
                                elevation: 5,
                            }}
                        >
                            <View className="flex-1 rounded-[12px] bg-white px-2.5 py-3">

                                {/* Encabezado de inventario */}
                                <View className="mb-3 flex-row items-center">
                                    <Ionicons
                                        name="cube"
                                        size={14}
                                        color={COLORS.primaryDark}
                                    />

                                    <View className="ml-2 h-1.5 w-[65%] rounded-full bg-sena-soft" />
                                </View>

                                {/* Elementos del inventario */}
                                {[
                                    "desktop-outline",
                                    "laptop-outline",
                                    "print-outline",
                                    "cube-outline",
                                ].map((icon, index) => (
                                    <View
                                        key={index}
                                        className="mb-2 flex-row items-center"
                                    >
                                        <View className="h-5 w-5 items-center justify-center rounded-md bg-sena-soft">
                                            <Ionicons
                                                name={icon}
                                                size={11}
                                                color={COLORS.primaryDark}
                                            />
                                        </View>

                                        <View className="ml-2 flex-1">
                                            <View className="h-1 w-[90%] rounded-full bg-[#D8E5DE]" />
                                            <View className="mt-1 h-1 w-[60%] rounded-full bg-[#EDF2EF]" />
                                        </View>

                                        <Ionicons
                                            name="checkmark-circle"
                                            size={12}
                                            color={COLORS.primary}
                                        />
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* Cajas de inventario */}
                        <View className="absolute right-[7%] top-5">

                            {/* Caja superior */}
                            <View
                                className="h-[61px] w-[68px] rounded-lg bg-[#A9C8B5] p-2"
                                style={{
                                    borderBottomWidth: 5,
                                    borderBottomColor: "#80A990",
                                    elevation: 3,
                                }}
                            >
                                <View className="h-2 w-full rounded-sm bg-[#D8E9DE]" />

                                <View className="mt-2 self-end rounded-sm bg-white/80 p-1">
                                    <Ionicons
                                        name="qr-code-outline"
                                        size={15}
                                        color={COLORS.primaryDark}
                                    />
                                </View>
                            </View>

                            {/* Caja intermedia */}
                            <View
                                className="mt-[-2px] h-[48px] w-[83px] rounded-lg bg-[#8DB59D] p-2"
                                style={{
                                    borderBottomWidth: 5,
                                    borderBottomColor: "#709B81",
                                }}
                            >
                                <View className="h-2 w-full rounded-sm bg-[#D5E7DB]" />

                                <Ionicons
                                    name="qr-code-outline"
                                    size={14}
                                    color={COLORS.primaryDark}
                                    style={{
                                        alignSelf: "flex-end",
                                        marginTop: 3,
                                    }}
                                />
                            </View>

                            {/* Caja inferior */}
                            <View
                                className="mt-[-2px] h-[48px] w-[95px] rounded-lg bg-[#7FA88F] p-2"
                                style={{
                                    borderBottomWidth: 5,
                                    borderBottomColor: "#638B74",
                                }}
                            >
                                <View className="h-2 w-full rounded-sm bg-[#D5E7DB]" />

                                <Ionicons
                                    name="qr-code-outline"
                                    size={14}
                                    color={COLORS.primaryDark}
                                    style={{
                                        alignSelf: "flex-end",
                                        marginTop: 3,
                                    }}
                                />
                            </View>
                        </View>
                    </View>

                    {/* =================================
                        4. BENEFICIOS
                    ================================== */}

                    <View className="mt-2 gap-3">
                        {BENEFICIOS.map((beneficio) => (
                            <View
                                key={beneficio.texto}
                                className="flex-row items-center"
                            >
                                <View className="h-10 w-10 items-center justify-center rounded-full bg-sena-soft">
                                    <Ionicons
                                        name={beneficio.icon}
                                        size={20}
                                        color={COLORS.primaryDark}
                                    />
                                </View>

                                <Text className="ml-3 flex-1 text-[14px] font-medium leading-[17px] text-gray-700">
                                    {beneficio.texto}
                                </Text>
                            </View>
                        ))}
                    </View>

                    {/* =================================
                        5. BOTONES Y PIE DE PÁGINA
                    ================================== */}

                    <View className="mt-5">

                        {/* Iniciar sesión */}
                        <Pressable
                            onPress={() => router.push("/auth/login")}
                            className="h-12 flex-row items-center justify-center rounded-full bg-sena-dark"
                        >
                            <Text className="text-[13px] font-bold text-white">
                                Iniciar sesión
                            </Text>

                            <Ionicons
                                name="arrow-forward"
                                size={16}
                                color={COLORS.white}
                                style={{ marginLeft: 6 }}
                            />
                        </Pressable>

                        {/* Crear cuenta */}
                        <Pressable
                            onPress={() => router.push("/auth/register")}
                            className="mt-2 h-12 items-center justify-center rounded-full border border-sena-dark bg-white"
                        >
                            <Text className="text-[13px] font-bold text-sena-dark">
                                Crear cuenta
                            </Text>
                        </Pressable>

                        {/* Pie de página */}
                        <View className="mt-5 flex-row items-center justify-center">
                            <Ionicons
                                name="shield-checkmark-outline"
                                size={12}
                                color={COLORS.gray400}
                            />

                            <Text className="ml-1.5 text-[9px] text-gray-400">
                                Plataforma segura del SENA · Popayán
                            </Text>
                        </View>
                    </View>

                </Animated.View>
            </ScrollView>
        </SafeAreaView>
    );
}
