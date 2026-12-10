# Portafolio de Daniel Moyolema

Sitio personal con proyectos, habilidades, certificaciones y datos de contacto.
Producción: **https://portfolio.dannydevec.me**

## Stack

- React 19 + TypeScript 5 (Create React App 5)
- React Router 7
- Tailwind CSS 3
- react-icons
- Despliegue en Netlify (gestor de paquetes: **pnpm**)

## Scripts

| Comando           | Qué hace                                                                 |
| ----------------- | ------------------------------------------------------------------------ |
| `pnpm start`      | Genera `sitemap.xml`/`robots.txt` y levanta el servidor de desarrollo    |
| `pnpm build`      | Genera SEO, compila para producción y crea un HTML por ruta (`build/`)   |
| `pnpm test`       | Ejecuta los tests (Jest + Testing Library)                               |
| `pnpm typecheck`  | Revisión de tipos con TypeScript                                         |
| `pnpm lint`       | ESLint sobre `src/`                                                      |
| `pnpm seo`        | Solo regenera `public/sitemap.xml` y `public/robots.txt`                 |

## Variables de entorno

Create React App solo expone variables con prefijo `REACT_APP_` y las fija **al compilar**.
Prioridad: variables del sistema/Netlify > `.env.local` > `.env`.

| Variable                              | Uso                                                        |
| ------------------------------------- | ---------------------------------------------------------- |
| `REACT_APP_SITE_URL`                  | Dominio público sin `/` final (canonical, Open Graph, sitemap) |
| `REACT_APP_CONTACT_EMAIL`             | Correo mostrado en el sitio; vacío = no se muestra         |
| `REACT_APP_WHATSAPP_NUMBER`           | Número con código de país, solo dígitos                    |
| `REACT_APP_GOOGLE_SITE_VERIFICATION`  | (Opcional) código de verificación de Google Search Console |

- `.env` está versionado con valores por defecto no secretos.
- Los valores personales (p. ej. el correo) van en `.env.local` (ignorado por git) y en
  **Netlify → Site configuration → Environment variables**.
- **Cambiar de dominio:** actualiza `REACT_APP_SITE_URL` en Netlify (y en `.env`), vuelve a
  desplegar y ajusta la regla de redirección del dominio `netlify.app` en `public/_redirects`.

## Estructura

```
src/
  assets/         imágenes (WebP) y documentos PDF (CV y certificados)
  components/     Navbar, Footer, ErrorBoundary, WhatsAppButton, Projects (tarjeta y panel de detalle) y UI compartida
  config/         env.ts (variables de entorno) y seo.json (metadatos por ruta)
  constants/      datos del portafolio: proyectos, experiencia, formación, hackatones, tecnologías, certificaciones
  hooks/          useSeo
  pages/          Home, About, Projects, Certifications, Hackathons, Contact, NotFound
scripts/
  generate-seo.js   antes del build: sitemap.xml y robots.txt
  prerender-meta.js después del build: HTML por ruta y 404.html
```

Para **agregar un proyecto, hackatón o certificación**, edita `src/constants/index.ts`.
Las tecnologías de cada tarjeta se agrupan por área (Frontend, Backend, Datos y BI, IA y
Machine Learning...) según `TECH_AREA_BY_NAME`; si usas una tecnología nueva, agrégala ahí
(un test avisa si alguna queda sin área). En proyectos de equipo, `role` indica qué hiciste,
y `context` marca si fue freelance, académico o personal.

Los colores, sombras y animaciones están definidos una sola vez en `tailwind.config.js`
(`paper`, `surface`, `line`, `ink`, `accent`, `award`) y los componentes base (`btn-*`, `chip`,
`card`, `container-page`) en `src/styles/globals.css`. Cada proyecto tiene un enlace directo a su
detalle: `/projects?proyecto=<id>`.

Para **actualizar el CV**, reemplaza `src/assets/documents/CV_Daniel Moyolema.pdf` manteniendo el nombre.
Para **agregar una página**, crea el componente, regístralo en `src/App.tsx` y en
`NAVIGATION_ITEMS`, y añade su ruta en `src/config/seo.json` (de lo contrario Netlify
devolverá 404 al entrar directamente a esa URL).

## SEO

1. **Metadatos por ruta**: `src/config/seo.json` es la única fuente de títulos y descripciones.
2. **HTML por ruta** (`scripts/prerender-meta.js`): cada ruta tiene su propio `index.html` con
   título, descripción, canonical y Open Graph correctos, para bots que no ejecutan JavaScript
   (WhatsApp, LinkedIn, X, Facebook).
3. **En el navegador** el hook `useSeo` mantiene esos mismos valores al navegar.
4. **404 real**: no hay regla catch-all; las rutas inexistentes reciben `404.html` con estado 404 y `noindex`.
5. **Datos estructurados** JSON-LD (`WebSite`, `ProfilePage`, `Person`) en `public/index.html`.
6. **Imagen social** `public/og-image.png` (1200×630).
7. **Dominio único**: `netlify.app` redirige con 301 al dominio propio.

Tras desplegar: verifica el dominio en Google Search Console, envía
`https://portfolio.dannydevec.me/sitemap.xml` y valida con la
[Prueba de resultados enriquecidos](https://search.google.com/test/rich-results).
