/** Tipos del contrato `/v1/notificaciones` y de Firebase Cloud Messaging. */

export type TipoNotificacion =
    | "general"
    | "rol_asignado"
    | "ambiente_asignado"
    | "asignacion_creada"
    | "asignacion_actualizada"
    | "reporte_creado"
    | "reporte_actualizado"
    | "stock_actualizado";

export interface Notificacion {
    id: number;
    user_id?: number;
    titulo: string;
    mensaje: string;
    tipo: TipoNotificacion | string;
    leida: boolean;
    data: Record<string, unknown> | null;
    created_at?: string;
    updated_at?: string;
    /** Compatibilidad con el servicio anterior (alertas locales). */
    fecha?: string;
}

export interface NotificacionesPaginadas {
    current_page: number;
    data: Notificacion[];
    last_page: number;
    per_page?: number;
    total: number;
    from?: number | null;
    to?: number | null;
}

export interface ContadorNotificaciones {
    sin_leer: number;
}

export interface PushDevice {
    id: number;
    token_preview: string;
    created_at?: string;
    updated_at?: string;
    plataforma?: string;
    activo?: boolean;
}

export interface PushResultadoItem {
    token_preview: string;
    name?: string | null;
    error?: string | null;
}

export interface PushResultado {
    enviados: number;
    fallidos: number;
    resultados?: PushResultadoItem[];
    name?: string;
}

export interface PushSendPayload {
    token?: string;
    user_id?: number | string;
    tokens?: string[];
    titulo: string;
    cuerpo: string;
    url?: string;
    data?: Record<string, unknown>;
}

export interface PushEstado {
    valido: boolean;
    project_id?: string;
}

export interface RolUsuario {
    rol: string;
    estado?: string;
    nombre?: string;
    name?: string;
}

export interface UsuarioConRoles {
    id: number | string;
    nombre?: string;
    email?: string;
    roles: RolUsuario[] | string[];
    rol?: string;
}

/** Los mensajes FCM llevan todos los valores de `data` como string. */
export type DatosPush = Record<string, string | undefined>;

export interface MensajePush {
    messageId?: string;
    data?: DatosPush;
    notification?: { title?: string; body?: string } | null;
}
