# alvaroyebra.es

Porfolio personal de **Álvaro Yebra**, estudiante de ASIR con perfil en Ciberseguridad.

🌐 **https://alvaroyebra.es**

## Cómo está hecho

- **HTML, CSS y JavaScript sin frameworks**: una sola página estática, sin dependencias externas.
- **Bilingüe (ES/EN)**: detecta el idioma del navegador la primera vez y recuerda la elección.
- **Tema claro, oscuro o automático**, según el sistema del visitante.
- **Animaciones al hacer scroll** que se desactivan si el visitante tiene activado "reducir movimiento".
- **Rendimiento**: imágenes WebP, fuente Inter alojada en el propio dominio (sin Google Fonts) y carga diferida.
- **Seguridad**: cabeceras HTTP endurecidas (HSTS, CSP, X-Frame-Options, Permissions-Policy…) en [`_headers`](./_headers).

## Despliegue (CI/CD)

El sitio se publica con **Cloudflare Pages** conectado a este repositorio: cada `git push` a `main` despliega automáticamente la nueva versión. No hay paso de compilación: Cloudflare sirve los archivos tal cual.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página principal |
| `404.html` | Página de error propia |
| `_headers` | Cabeceras de seguridad y caché |
| `functions/whatsapp.js` | Botón de WhatsApp: redirige usando un secreto de Cloudflare, sin exponer el número en el código |
| `robots.txt`, `sitemap.xml` | Indexación en buscadores |

## Licencia

© 2026 Álvaro Yebra. Código de la web disponible para consulta; el contenido (textos e imágenes) es personal.
