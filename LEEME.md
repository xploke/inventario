# Inventario de casa: app propia

App web instalable (PWA) en GitHub Pages con base de datos Firebase (plan gratuito Spark).
No usa Claude al funcionar: no gasta tokens ni necesita cuentas de Claude.

## Archivos
- `index.html`: la app.
- `config.js`: configuración de Firebase (no es secreta).
- `firestore.rules`: quién puede leer y escribir (lista de emails de casa).
- `manifest.webmanifest`, `sw.js`, `icons/`: para instalarla como app y que abra sin conexión.

## Configurar Firebase (una vez)
1. https://console.firebase.google.com → Crear proyecto (sin Google Analytics).
2. Authentication → Comenzar → Correo electrónico/contraseña → Habilitar.
   - Pestaña Usuarios → Añadir usuario para cada persona de casa.
   - Configuración → Acciones del usuario → desmarcar "Habilitar la creación (registro)".
3. Firestore Database → Crear base de datos → ubicación en Europa → modo producción.
   - Pestaña Reglas → pegar `firestore.rules` con vuestros emails → Publicar.
4. Configuración del proyecto (engranaje) → Tus apps → icono Web `</>` → registrar app (sin Hosting)
   → copiar el objeto `firebaseConfig` a `config.js`.

## Límites gratuitos (Spark)
Firestore: 1 GiB, 50.000 lecturas y 20.000 escrituras al día. Una casa no se acerca.

## Instalar en el móvil
- Android (Chrome): menú ⋮ → Instalar app / Añadir a pantalla de inicio.
- iPhone (Safari): Compartir → Añadir a pantalla de inicio.
Se abre a pantalla completa, sin barras del navegador.

## Al subir cambios
Subir la versión `V` en `sw.js` para que los móviles cojan la nueva versión.
