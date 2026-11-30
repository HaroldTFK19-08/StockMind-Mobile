import { ROLES, rolActivo } from "@/modules/auth/roles";

/**
 * Un "portal" por rol: qué pestañas ve, a dónde lleva su perfil y
 * qué opciones extra aparecen en el menú lateral.
 * Las rutas deben existir en /app/<carpeta>/.
 */
export const PORTALS = {
    [ROLES.ADMIN]: {
        base: "/admin",
        tabs: [
            { name: "home", title: "Inicio", icon: "home" },
            { name: "elementos", title: "Inventario", icon: "cube" },
            { name: "movimientos", title: "Movimientos", icon: "git-compare" },
            { name: "prestamos", title: "Préstamos", icon: "hand-left" },
            { name: "reportes", title: "Reportes", icon: "document-text" },
        ],
        // Rutas que existen en /app/admin pero no van en la barra inferior (se abren desde el menú)
        hidden: ["usuarios", "notificaciones", "perfil", "centros", "sedes", "ambientes", "almacenes", "categorias", "fichas"],
        notifications: "/admin/notificaciones",
        menuSections: [
            {
                title: "ESTRUCTURA",
                items: [
                    { label: "Centros", description: "Unidades principales", icon: "business-outline", href: "/admin/centros" },
                    { label: "Sedes", description: "Sedes de cada centro", icon: "git-branch-outline", href: "/admin/sedes" },
                    { label: "Ambientes", description: "Salones, talleres y laboratorios", icon: "easel-outline", href: "/admin/ambientes" },
                    { label: "Almacenes", description: "Dónde se guardan los elementos", icon: "archive-outline", href: "/admin/almacenes" },
                ],
            },
            {
                title: "CONFIGURACIÓN",
                items: [
                    { label: "Usuarios", description: "Personas registradas", icon: "people-outline", href: "/admin/usuarios" },
                    { label: "Fichas", description: "Grupos de formación", icon: "id-card-outline", href: "/admin/fichas" },
                    { label: "Categorías", description: "Tipos de elementos", icon: "pricetags-outline", href: "/admin/categorias" },
                    { label: "Notificaciones", description: "Novedades del sistema", icon: "notifications-outline", href: "/admin/notificaciones" },
                ],
            },
        ],
    },
    [ROLES.INSTRUCTOR]: {
        base: "/instructor",
        tabs: [
            { name: "home", title: "Inicio", icon: "home" },
            { name: "ambientes", title: "Ambientes", icon: "easel" },
            { name: "asignaciones", title: "Asignaciones", icon: "clipboard" },
            { name: "reportes", title: "Reportes", icon: "document-text" },
        ],
        hidden: ["perfil", "notificaciones"],
        notifications: "/instructor/notificaciones",
        menu: [
            { label: "Notificaciones", description: "Novedades del sistema", icon: "notifications-outline", href: "/instructor/notificaciones" },
        ],
    },
    [ROLES.CUENTADANTE]: {
        base: "/cuentaDante",
        menuTitle: "OPERACIÓN",
        tabs: [
            { name: "home", title: "Inicio", icon: "home" },
            { name: "asignaciones", title: "Asignaciones", icon: "clipboard" },
            { name: "prestamos", title: "Préstamos", icon: "hand-left" },
            { name: "movimientos", title: "Movimientos", icon: "git-compare" },
        ],
        hidden: ["perfil", "ambientes", "traslados", "alertas", "notificaciones"],
        notifications: "/cuentaDante/notificaciones",
        menu: [
            { label: "Ambientes", description: "Salones, talleres y laboratorios", icon: "easel-outline", href: "/cuentaDante/ambientes" },
            { label: "Traslados", description: "Cambios de ubicación", icon: "swap-horizontal-outline", href: "/cuentaDante/traslados" },
            { label: "Alertas", description: "Novedades por revisar", icon: "alert-circle-outline", href: "/cuentaDante/alertas" },
            { label: "Notificaciones", description: "Novedades del sistema", icon: "notifications-outline", href: "/cuentaDante/notificaciones" },
        ],
    },
    [ROLES.APRENDIZ]: {
        base: "/aprendiz",
        tabs: [
            { name: "home", title: "Inicio", icon: "home" },
            { name: "elementos", title: "Mis elementos", icon: "cube" },
            { name: "reportes", title: "Reportes", icon: "document-text" },
        ],
        hidden: ["perfil", "notificaciones"],
        notifications: "/aprendiz/notificaciones",
        menu: [
            { label: "Notificaciones", description: "Novedades del sistema", icon: "notifications-outline", href: "/aprendiz/notificaciones" },
        ],
    },
};

export const homeOf = (rol) => (PORTALS[rol] ? `${PORTALS[rol].base}/home` : "/auth/inicio");
export const profileOf = (rol) => (PORTALS[rol] ? `${PORTALS[rol].base}/perfil` : "/auth/inicio");

/** Funciones que miran el rol activo del usuario (puede tener varios). */
export const portalDeUsuario = (user) => PORTALS[rolActivo(user)];
export const homeDeUsuario = (user) => homeOf(rolActivo(user));
export const profileDeUsuario = (user) => profileOf(rolActivo(user));
export const portalDelSegmento = (segmento) =>
    Object.values(PORTALS).find((portal) => portal.base === `/${segmento}`) ?? null;
