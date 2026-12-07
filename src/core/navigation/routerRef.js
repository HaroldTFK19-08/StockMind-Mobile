/**
 * Referencia al router de Expo Router. El cliente HTTP no puede usar hooks,
 * así que el layout raíz registra el router aquí y los interceptores pueden
 * redirigir (por ejemplo, después de un 401).
 */
let routerRef = null;

export const setRouterRef = (router) => {
    routerRef = router;
};

export const navigateToLogin = () => {
    try {
        routerRef?.replace?.("/auth/login");
    } catch {
        // Durante el arranque el router todavía puede no estar listo.
    }
};
