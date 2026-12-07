import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { tokenStorage, userStorage } from "@/core";
import { clearSession as clearSharedSession, onSessionCleared } from "@/core/session/session";
import { useToast } from "@/shared/ui";
import { activarPushTrasLogin, desvincularDispositivoPush } from "@/modules/notificaciones/pushService";
import { authService } from "./auth.service";
import { usuariosService } from "@/modules/usuarios/usuarios.service";
import { normalizarUsuario, ROLES, rolesAprobados, tieneRol } from "./roles";

const AuthContext = createContext(null);
const ROLES_VALIDOS = Object.values(ROLES);

/**
 * Estado global de sesión.
 *   status: "restoring" (leyendo la sesión guardada) | "ready"
 *   user:   usuario autenticado o null
 *   user.roles: [{ rol, estado }] → un usuario puede tener varios roles
 *   user.rol: rol activo con el que se entra a los portales
 */
export function AuthProvider({ children }) {
    const toast = useToast();
    const [status, setStatus] = useState("restoring");
    const [user, setUser] = useState(null);

    const clearSession = useCallback(async () => {
        await clearSharedSession();
        setUser(null);
    }, []);

    // Un 401 del apiClient limpia la sesión desde fuera del contexto.
    useEffect(() => onSessionCleared(() => setUser(null)), []);

    const saveUser = useCallback(async (nextUser) => {
        const normalizado = normalizarUsuario(nextUser);
        setUser(normalizado);
        await userStorage.set(normalizado);
        return normalizado;
    }, []);

    const startSession = useCallback(
        async ({ token, user: nextUser }) => {
            const normalizado = normalizarUsuario(nextUser);
            if (!normalizado?.rol || !ROLES_VALIDOS.includes(normalizado.rol)) {
                throw new Error("Tu cuenta no tiene un rol válido para usar la app.");
            }
            await tokenStorage.set(token);
            return saveUser(normalizado);
        },
        [saveUser]
    );

    // Restaurar sesión al abrir la app
    useEffect(() => {
        let activo = true;
        (async () => {
            try {
                const [token, cached] = await Promise.all([tokenStorage.get(), userStorage.get()]);
                if (!token || !cached) return;
                if (activo) setUser(normalizarUsuario(cached));
            } catch {
                await clearSession();
            } finally {
                if (activo) setStatus("ready");
            }
        })();
        return () => {
            activo = false;
        };
    }, [clearSession]);

    const login = useCallback(
        async (credentials) => {
            const session = await authService.login(credentials);
            await startSession(session);
            // El registro push no debe impedir entrar a la app.
            activarPushTrasLogin().catch(() => {});
            return session.user;
        },
        [startSession]
    );

    /** Valida el código de activación y, si devuelve sesión, la inicia. */
    const verificarCodigo = useCallback(
        async ({ correo, codigo }) => {
            const respuesta = await authService.verificarCodigo({ correo, codigo });
            if (respuesta?.token && respuesta?.usuario) {
                await startSession({ token: respuesta.token, user: respuesta.usuario });
                activarPushTrasLogin().catch(() => {});
            }
            return respuesta;
        },
        [startSession]
    );

    const register = useCallback(
        async (values) => {
            const result = await authService.register(values);
            if (result?.token && result?.user) await startSession(result);
            return result;
        },
        [startSession]
    );

    /** Cambia el portal activo cuando la persona tiene varios roles aprobados. */
    const setRolActivo = useCallback(
        async (rol) => {
            if (!user || !tieneRol(user, rol)) return null;
            return saveUser({ ...user, rol });
        },
        [user, saveUser]
    );

    /** Vuelve a leer la cuenta guardada después de la aprobación del administrador. */
    const recargarSesion = useCallback(async () => {
        if (!user?.id) return user;
        const actualizado = await authService.refresh(user.id, user);
        return saveUser(actualizado);
    }, [user, saveUser]);

    const updateProfile = useCallback(
        async (values) => {
            if (!user?.id) throw new Error("No se pudo identificar tu cuenta.");
            const updated = await usuariosService.update(user.id, values);
            const returnedFields = Object.fromEntries(
                Object.entries(updated).filter(([, value]) => value !== undefined)
            );
            const nextUser = { ...user, ...returnedFields, ...values };
            return saveUser(nextUser);
        },
        [user, saveUser]
    );

    /**
     * Desvincula el dispositivo push ANTES de borrar la sesión. Si falla, se
     * cierra igual y se reporta al usuario.
     */
    const logout = useCallback(async () => {
        let falloPush = null;
        try {
            await desvincularDispositivoPush();
        } catch (error) {
            falloPush = error;
        }

        try {
            await authService.cerrarSesion();
        } catch {
            // La sesión local se cierra de todas formas.
        }

        await clearSession();

        if (falloPush) {
            toast.show("Sesión cerrada, pero no se pudo desvincular el dispositivo push.", "error");
        }
    }, [clearSession, toast]);

    const value = useMemo(
        () => ({
            status,
            user,
            isAuthenticated: Boolean(user),
            rolesAprobados: rolesAprobados(user),
            login,
            verificarCodigo,
            register,
            setRolActivo,
            recargarSesion,
            updateProfile,
            logout,
        }),
        [status, user, login, verificarCodigo, register, setRolActivo, recargarSesion, updateProfile, logout]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
    return ctx;
}
