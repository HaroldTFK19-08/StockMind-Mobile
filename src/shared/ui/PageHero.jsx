
import { View, Text } from "react-native";

/** Banner verde oscuro con decoración y bordes curvos. */
export default function PageHero({
    title,
    subtitle,
    children,
    compact = false,
    className = "",
    showDecor = true
}) {
    return (
        <View
            className={`relative overflow-hidden rounded-b-[36px] px-6 pt-8 ${
                compact ? "pb-16" : "pb-20"
            } ${className || "bg-[#176B49]"}`}
        >
            
            {/* Círculos decorativos del fondo */}
            {showDecor && (
                <>
                    <View className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/[0.06]" />

                    <View className="absolute -right-12 -bottom-28 h-48 w-48 rounded-full bg-black/[0.10]" />

                    <View className="absolute -left-20 -bottom-32 h-56 w-56 rounded-full bg-white/[0.04]" />
                </>
            )}

            {/* Contenido */}
            <View className="relative z-10">
                <Text className="text-[30px] leading-9 font-extrabold tracking-tight text-white">
                    {title}
                </Text>

                {subtitle ? (
                    <Text className="mt-1 text-[15px] leading-5 text-green-50">
                        {subtitle}
                    </Text>
                ) : null}

                {children}
            </View>
        </View>
    );
}
