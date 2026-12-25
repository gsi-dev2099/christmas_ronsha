# Carta de Navidad

Página web estática, romántica y responsiva (HTML5 + CSS3 + JavaScript vanilla) pensada para compartirse desde el celular y publicarse gratis en **GitHub Pages**, sin dependencias ni pasos de compilación.

## Cómo personalizarla y publicarla en 3 pasos

### 1. Personaliza tu carta y los adornos
- En `script.js`, edita el bloque `CARTA_CONFIG` al principio del archivo (`destinatario`, `remitente`, `fecha`, `saludo`, `parrafos`, `razonesGracias`, `deseoFinal`, `etiquetaBotonSorpresa` y `mensajeSorpresa`).
- En `decorations.js`, edita `DECORATION_CONFIG` si quieres ajustar los colores del árbol, luces, esferas y corazones, o activar/desactivar los SVGs navideños (guirnalda, árbol, acebo, estrellas y corazones).

### 2. Sube los archivos a un repositorio de GitHub
Asegúrate de incluir en la raíz de tu repositorio estos archivos:
- `index.html`
- `styles.css`
- `decorations.js`
- `script.js`
- `.nojekyll`

### 3. Activa GitHub Pages
1. En tu repositorio de GitHub, ve a **Settings → Pages**.
2. En **Build and deployment → Source**, elige **Deploy from a branch**.
3. Selecciona tu rama principal (`main` o `master`) y la carpeta **`/ (root)`**, luego haz clic en **Save**.

En menos de un minuto tendrás el enlace público listo para enviárselo a tu pareja.
