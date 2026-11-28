import { Redirect } from "expo-router";
import { useAuth, usuarioPendiente, rolActivo, WelcomeScreen } from "@/modules/auth";
import { homeOf } from "@/navigation/portals";

/** Punto de entrada: invitados ven la bienvenida; las sesiones siguen a su portal. */
export default function Index() {
    const { user } = useAuth();
    if (!user) return <WelcomeScreen />;
    if (usuarioPendiente(user)) return <Redirect href="/auth/pendiente" />;
    return <Redirect href={homeOf(rolActivo(user))} />;
}
