# Inventario de casa: app propia

App web instalable (PWA) en GitHub Pages con base de datos Firebase (plan gratuito Spark).
No usa Claude al funcionar: no gasta tokens ni necesita cuentas de Claude.

## Archivos
- `index.html`: la app.
- `config.js`: no está en el repositorio. Lo crea GitHub Actions al publicar, a partir del secreto `FIREBASE_CONFIG`.
- `firestore.rules`: quién puede leer y escribir (lista de emails de casa).
- `manifest.webmanifest`, `sw.js`, `icons/`: para instalarla como app y que abra sin conexión.

## Configurar Firebase (una vez)
1. Authentication → Método de acceso → Google → Habilitar.
2. Authentication → Configuración → Dominios autorizados → añadir `xploke.github.io`.
3. Firestore Database → Reglas → pegar `firestore.rules` con los Gmail de casa → Publicar.
No hace falta crear usuarios: cada persona entra con su cuenta de Google y las reglas deciden quién tiene acceso.

## Publicar la web
Se publica sola con cada cambio (`.github/workflows/deploy.yml`). Settings → Pages → Source: "GitHub Actions".
Dirección: https://xploke.github.io/inventario/

## Límites gratuitos (Spark)
Firestore: 1 GiB, 50.000 lecturas y 20.000 escrituras al día. Una casa no se acerca.

## Instalar en el móvil
- Android (Chrome): menú ⋮ → Instalar app / Añadir a pantalla de inicio.
- iPhone (Safari): Compartir → Añadir a pantalla de inicio.
Se abre a pantalla completa, sin barras del navegador.

## Al subir cambios
Subir la versión `V` en `sw.js` para que los móviles cojan la nueva versión.
La app abre con lo guardado y se actualiza por detrás: los cambios se ven la segunda vez que se abre con conexión.
Si cambias la versión de Firebase o de ZXing en `index.html`, cámbiala también en `sw.js`.
