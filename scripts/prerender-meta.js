/**
 * Paso posterior al build: crea un HTML por ruta con sus propias meta etiquetas.
 *
 * Por qué: la app es una SPA y su HTML inicial es el mismo para todas las rutas.
 * Google ejecuta JavaScript, pero los bots de redes sociales (WhatsApp, LinkedIn, X,
 * Facebook) y otros buscadores leen solo el HTML inicial. Con este paso:
 *   build/index.html           -> metadatos de "/"
 *   build/about/index.html     -> metadatos de "/about"  (Netlify lo sirve en /about)
 *   build/404.html             -> página 404 real (status 404 + noindex)
 * El contenido sigue renderizándose con React en el navegador.
 */
const fs = require('fs');
const path = require('path');
const { ROOT, siteUrl, googleSiteVerification } = require('./lib/env');
const seo = require('../src/config/seo.json');

const BUILD_DIR = path.join(ROOT, 'build');
const template = fs.readFileSync(path.join(BUILD_DIR, 'index.html'), 'utf8');

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const canonicalUrl = (routePath) => `${siteUrl}${routePath === '/' ? '/' : routePath}`;

/** Reemplaza el atributo content/href de una etiqueta identificada por su atributo clave */
function setAttr(html, keyAttr, keyValue, valueAttr, value) {
  const pattern = new RegExp(`(<(?:meta|link)[^>]*${keyAttr}="${keyValue}"[^>]*${valueAttr}=")[^"]*(")`);
  if (!pattern.test(html)) throw new Error(`[seo] No se encontró ${keyAttr}="${keyValue}" en index.html`);
  return html.replace(pattern, `$1${escapeHtml(value)}$2`);
}

function applyMeta(html, { title, description, url, noindex }) {
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  out = setAttr(out, 'name', 'description', 'content', description);
  out = setAttr(out, 'property', 'og:title', 'content', title);
  out = setAttr(out, 'property', 'og:description', 'content', description);
  out = setAttr(out, 'name', 'twitter:title', 'content', title);
  out = setAttr(out, 'name', 'twitter:description', 'content', description);

  if (noindex) {
    out = setAttr(out, 'name', 'robots', 'content', 'noindex, follow');
    out = out.replace(/<link[^>]*rel="canonical"[^>]*>/, '');
    out = out.replace(/<meta[^>]*property="og:url"[^>]*>/, '');
  } else {
    out = setAttr(out, 'rel', 'canonical', 'href', url);
    out = setAttr(out, 'property', 'og:url', 'content', url);
  }

  if (googleSiteVerification) {
    out = out.replace(
      '</head>',
      `<meta name="google-site-verification" content="${escapeHtml(googleSiteVerification)}"></head>`
    );
  }
  return out;
}

for (const route of seo.routes) {
  const html = applyMeta(template, { ...route, url: canonicalUrl(route.path) });
  const outDir = route.path === '/' ? BUILD_DIR : path.join(BUILD_DIR, route.path);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
}

fs.writeFileSync(path.join(BUILD_DIR, '404.html'), applyMeta(template, { ...seo.notFound, noindex: true }));

console.log(`[seo] HTML por ruta generado (${seo.routes.length} rutas + 404.html) para ${siteUrl}`);
