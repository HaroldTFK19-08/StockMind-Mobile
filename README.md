# StockMind · App móvil

Gestor de inventario del SENA construido con Expo Router y NativeWind.

## Puesta en marcha

```bash
npm install
npx expo start --clear
```

Los servicios en `src/modules/*/*.service.js` consumen el backend Laravel en
`EXPO_PUBLIC_API_URL` (por ejemplo `http://10.10.34.13:8000/v1`). El inicio de
sesión usa `POST /v1/auth/login` y guarda el token de Sanctum para las demás
peticiones. El registro sigue siendo local mientras se adapta al backend, así que
las cuentas creadas desde la app no sirven para entrar con el servidor.

## Notificaciones push

La app obtiene el token FCM nativo del dispositivo y lo registra en
`POST /notificaciones/push/registrar`. Para compilar push nativo, configura
`android.googleServicesFile` y `android.package` en Expo con el archivo y el
identificador de la app Android de Firebase. Para iOS, configura
`ios.googleServicesFile` y `ios.bundleIdentifier` con los datos de su app
Firebase. Las variables `VITE_FIREBASE_*` son configuración de Firebase Web y
no sustituyen esos archivos nativos. No incluyas la clave privada de la cuenta
de servicio Firebase del backend en la app móvil. Para iOS, registra también
una clave APNs en el proyecto Firebase y habilita Push Notifications en las
credenciales de compilación.

Las notificaciones remotas requieren un development build o build de
producción; no funcionan en Expo Go para Android.

## Arquitectura

```text
app/       Rutas de Expo Router.
src/core/  Persistencia local de sesión y utilidades base.
src/shared/ UI, hooks, tema y utilidades reutilizables.
src/modules/ Dominios de negocio, pantallas y contratos de servicio.
```

Las pantallas consumen los servicios de su dominio. Estas cuentas de prueba sí
existen en la base de datos del backend y sirven para probar los portales por
rol. No deben usarse en producción:

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administrador | `admin@stockmind.test` | `Admin123!` |
| Instructor | `instructor@stockmind.test` | `Instructor123!` |
| Cuentadante | `cuentadante@stockmind.test` | `Cuentadante123!` |
| Aprendiz | `aprendiz@stockmind.test` | `Aprendiz123!` |

Las cuentas están definidas en `src/modules/auth/auth.service.js` y deben
reemplazarse por la integración real del backend antes de publicar la app.
