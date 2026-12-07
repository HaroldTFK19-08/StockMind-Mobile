import { tokenStorage, userStorage } from "@/core/storage/tokenStorage";

/**
 * Limpieza de sesión compartida. El cliente HTTP (401) y AuthProvider (logout)
 * usan la misma función para no duplicar la lógica de persistencia.
 */
const listeners = new Set();

export const onSessionCleared = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

export const clearSession = async () => {
    await Promise.all([tokenStorage.clear(), userStorage.clear()]);
    listeners.forEach((listener) => {
        try {
            listener();
        } catch {
            // Un listener roto no debe impedir el cierre de sesión.
        }
    });
};
