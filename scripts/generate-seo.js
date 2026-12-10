/**
 * Paso previo a start/build: genera public/sitemap.xml y public/robots.txt
 * a partir de REACT_APP_SITE_URL y de las rutas definidas en src/config/seo.json.
 */
const fs = require('fs');
const path = require('path');
const { ROOT, siteUrl } = require('./lib/env');
const seo = require('../src/config/seo.json');

const today = new Date().toISOString().slice(0, 10);
const toUrl = (routePath) => `${siteUrl}${routePath === '/' ? '/' : routePath}`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${seo.routes
  .map(
    (route) => `  <url>
    <loc>${toUrl(route.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robots = `# https://developers.google.com/search/docs/crawling-indexing/robots/intro
User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(ROOT, 'public', 'robots.txt'), robots);
console.log(`[seo] sitemap.xml y robots.txt generados para ${siteUrl}`);
