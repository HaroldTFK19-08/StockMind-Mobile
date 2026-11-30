import { useState } from "react";
import { Text } from "react-native";
import { BottomSheet, Button } from "@/shared/ui";
import { useAuth } from "../AuthProvider";

/** Confirmación reutilizable: se usa desde el perfil y desde el menú lateral. */
export default function ConfirmarCerrarSesion({ visible, onClose }) {
    const { logout } = useAuth();
    const [saliendo, setSaliendo] = useState(false);

    const salir = async () => {
        setSaliendo(true);
        try {
            await logout();
            onClose();
        } finally {
            setSaliendo(false);
        }
    };

    return (
        <BottomSheet
            visible={visible}
            onClose={saliendo ? () => {} : onClose}
            title="¿Cerrar sesión?"
            icon="log-out-outline"
        >
            <Text className="text-gray-600 leading-5 mb-5">
                Tendrás que ingresar de nuevo con tu correo y contraseña.
            </Text>
            <Button title="Sí, cerrar sesión" variant="danger" loading={saliendo} onPress={salir} />
            <Button
                title="Cancelar"
                variant="ghost"
                className="mt-2"
                disabled={saliendo}
                onPress={onClose}
            />
        </BottomSheet>
    );
}
