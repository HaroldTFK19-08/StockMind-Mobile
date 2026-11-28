import { View, Text, ScrollView, RefreshControl } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Screen, PageHero, StatCard, ActionCard, SectionTitle, Card, ErrorState } from "@/shared/ui";
import { useResource } from "@/shared/hooks";
import { COLORS } from "@/shared/theme";
import { firstName } from "@/shared/utils";
import PortalHeader from "@/navigation/PortalHeader";
import { useAuth } from "@/modules/auth/AuthProvider";
import { dashboardService } from "../dashboard.service";
import { HOME_CONFIG } from "../dashboard.config";
import { useDashboardAnimation } from "../hooks/useDashboardAnimation";
import RecentItem from "../components/RecentItem";

const hoy = () =>
    new Date().toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" });

/** Inicio de cualquier rol; el contenido sale de dashboard.config.js */
export default function HomeScreen() {
    const router = useRouter();
    const { user } = useAuth();
    const config = HOME_CONFIG[user?.rol];
    const resumen = useResource(() => dashboardService.resumen(user), [user?.id]);
    const animationStyle = useDashboardAnimation();

    if (!config) return null;

    const esAprendiz = user?.rol === "aprendiz";

    // Pares de tarjetas para la grilla 2xN
    const filas = [];
    for (let i = 0; i < config.stats.length; i += 2) filas.push(config.stats.slice(i, i + 2));

    const pendientes = config.stats
        .filter((s) => s.tone === "red" || s.tone === "amber")
        .reduce((total, s) => total + (resumen.data?.[s.key] ?? 0), 0);

    return (
        <Screen animationStyle={animationStyle}>
            <PortalHeader />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 40 }}
                refreshControl={
                    <RefreshControl
                        refreshing={resumen.refreshing}
                        onRefresh={resumen.refresh}
                        tintColor={COLORS.white}
                        colors={[COLORS.primary]}
                    />
                }
            >
                <PageHero
                    className="bg-[#2E6B4F]"
                    showDecor
                    title={`Hola, ${firstName(user?.nombre)}`}
                    subtitle={config.subtitle}
                >
                    <View className="flex-row items-center justify-between mt-5">
                        <View className="bg-white/15 rounded-full px-3.5 py-2 flex-row items-center gap-2">
                            <Ionicons name="calendar-outline" size={14} color={COLORS.white} />
                            <Text className="text-white text-xs font-semibold capitalize">
                                {hoy()}
                            </Text>
                        </View>
                        <View className="bg-white/15 rounded-full px-3 py-2 flex-row items-center gap-1.5">
                            <View className="w-2 h-2 rounded-full bg-green-300" />
                            <Text className="text-white text-xs font-bold">
                                Portal aprendiz
                            </Text>
                        </View>
                    </View>
                </PageHero>

                <View className="px-5 -mt-7">
                    <View className="bg-white rounded-[28px] p-4 border border-slate-100 shadow-md shadow-slate-900/10">
                        <View className="flex-row items-center justify-between mb-4">
                            <View>
                                <Text className="text-ink text-lg font-extrabold">Tu resumen</Text>
                                <Text className="text-gray-400 text-xs mt-1">
                                    Tu actividad en StockMind
                                </Text>
                            </View>
                            <View className="w-10 h-10 rounded-2xl bg-sena-soft items-center justify-center">
                                <Ionicons name="stats-chart-outline" size={21} color={COLORS.primary} />
                            </View>
                        </View>

                        <View className="gap-3">
                            {filas.map((fila, i) => (
                                <View key={i} className="flex-row gap-3">
                                    {fila.map((s) => (
                                        <StatCard
                                            key={s.key}
                                            icon={s.icon}
                                            tone={s.tone}
                                            label={s.label}
                                            value={resumen.data?.[s.key]}
                                            loading={resumen.loading}
                                        />
                                    ))}
                                    {fila.length === 1 ? <View className="flex-1" /> : null}
                                </View>
                            ))}
                        </View>
                    </View>
                </View>

                {resumen.error ? (
                    <View className="px-5 mt-5">
                        <ErrorState error={resumen.error} onRetry={resumen.reload} />
                    </View>
                ) : null}

                <View className="px-5 mt-8">
                    <View className="flex-row items-center justify-between mb-4">
                        <View>
                            <Text className="text-ink text-lg font-extrabold">Accesos rápidos</Text>
                            <Text className="text-gray-500 text-xs mt-1">
                                ¿Qué necesitas hacer hoy?
                            </Text>
                        </View>
                        <View className="w-10 h-10 rounded-2xl bg-sena-soft items-center justify-center">
                            <Ionicons name="flash-outline" size={21} color={COLORS.primary} />
                        </View>
                    </View>

                    <View className="gap-3">
                        {config.actions.map((a) => (
                            <ActionCard
                                key={a.title}
                                {...a}
                                onPress={() => router.push(a.href)}
                            />
                        ))}
                    </View>
                </View>

                {!resumen.loading && !resumen.error ? (
                    <View className="px-5 mt-7">
                        <Card className="p-0 overflow-hidden">
                            <View className={`h-1.5 ${pendientes ? "bg-amber-400" : "bg-sena"}`} />
                            <View className="flex-row items-center p-4">
                                <View className={`w-14 h-14 rounded-2xl items-center justify-center ${pendientes ? "bg-amber-50" : "bg-sena-soft"}`}>
                                    <Ionicons
                                        name={pendientes ? "alert-circle-outline" : "shield-checkmark"}
                                        size={27}
                                        color={pendientes ? COLORS.warning : COLORS.primary}
                                    />
                                </View>
                                <View className="flex-1 ml-3">
                                    <Text className="text-[15px] font-extrabold text-ink">
                                        {pendientes
                                            ? `${pendientes} ${pendientes === 1 ? "asunto pendiente" : "asuntos pendientes"}`
                                            : "¡Todo está en orden!"}
                                    </Text>
                                    <Text className="text-xs text-gray-500 mt-1 leading-5">
                                        {pendientes
                                            ? "Tienes novedades que puedes revisar en tus reportes."
                                            : "No tienes novedades por revisar. ¡Buen trabajo!"}
                                    </Text>
                                </View>
                                <Ionicons
                                    name="chevron-forward"
                                    size={18}
                                    color={COLORS.gray400}
                                />
                            </View>
                        </Card>
                    </View>
                ) : null}

                {resumen.data?.recientes?.length ? (
                    <View className="px-5 mt-8">
                        <View className="flex-row items-center justify-between mb-4">
                            <View className="flex-1">
                                <Text className="text-ink text-lg font-extrabold">
                                    {config.recientes.title}
                                </Text>
                                <Text className="text-gray-500 text-xs mt-1">
                                    El seguimiento de tu actividad
                                </Text>
                            </View>
                            <SectionTitle
                                title=""
                                actionLabel="Ver todo"
                                onAction={() => router.push(config.recientes.href)}
                            />
                        </View>

                        <Card className="py-2">
                            {resumen.data.recientes.map((item, idx) => (
                                <RecentItem
                                    key={item.id ?? idx}
                                    item={item}
                                    last={idx === resumen.data.recientes.length - 1}
                                />
                            ))}
                        </Card>
                    </View>
                ) : null}

                {esAprendiz ? (
                    <View className="px-5 mt-8">
                        <View className="rounded-[28px] bg-sena-dark p-5 overflow-hidden">
                            <View className="absolute -right-8 -top-10 w-36 h-36 rounded-full bg-white/10" />
                            <View className="absolute right-16 -bottom-16 w-32 h-32 rounded-full bg-white/10" />
                            <View className="relative flex-row items-center">
                                <View className="flex-1 pr-3">
                                    <Text className="text-white text-base font-extrabold">
                                        Cuida tus elementos
                                    </Text>
                                    <Text className="text-green-50 text-xs leading-5 mt-2">
                                        Recuerda mantener en buen estado los recursos que tienes asignados.
                                    </Text>
                                </View>
                                <View className="w-14 h-14 rounded-2xl bg-white/15 items-center justify-center">
                                    <Ionicons name="leaf-outline" size={30} color={COLORS.white} />
                                </View>
                            </View>
                        </View>
                    </View>
                ) : null}
            </ScrollView>
        </Screen>
    );
}