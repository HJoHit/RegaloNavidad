# Sorpresa de Kenia OS ♡

Sitio estático listo para publicar gratis con GitHub Pages.

## Personalizar antes de publicar
Abre `script.js` y edita el objeto `CONFIG` al inicio:

- `eventDate`: fecha real del concierto.
- `eventPlace`: recinto y ciudad.
- `ticketUrl`: opcional. Enlace privado/oficial a tus boletos. Si queda vacío, no aparece el botón.

También puedes editar la carta directamente en `index.html`.

## Publicar en GitHub Pages
1. Crea un repositorio público llamado `kenia-sorpresa` en GitHub.
2. Sube `index.html`, `style.css`, `script.js` y `README.md` (no es necesario subir esta carpeta README como tal).
3. En el repositorio entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Elige la rama `main` y la carpeta `/ (root)`, y guarda.
6. Espera unos minutos. La web quedará en:
   `https://TU-USUARIO.github.io/kenia-sorpresa/`

## Importante sobre los boletos
No subas a un repositorio público los PDF originales, códigos QR, códigos de barras ni capturas que permitan acceder al evento. El sitio muestra una tarjeta decorativa; usa un enlace privado/oficial solo si sabes que es seguro compartirlo.
