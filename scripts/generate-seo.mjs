import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { routes, site } from '../src/content/site.config.js';
import { projects } from '../src/content/projects.js';
import { apps } from '../src/content/apps.js';
import { software } from '../src/content/software.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, '../public');

console.log('🌐 Generating SEO assets: sitemap.xml & robots.txt...');

const origin = site.siteUrl && !site.siteUrl.includes('TODO') ? site.siteUrl : 'https://vazahat.dev';

// Compile all site URLs
const allUrls = [
  ...routes.map((r) => `${origin}${r.path}`),
  ...projects.map((p) => `${origin}/projects/${p.slug}`),
  ...apps.map((a) => `${origin}/apps/${a.slug}`),
  ...software.map((w) => `${origin}/software/${w.slug}`),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (url) => `  <url>
    <loc>${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${url === origin || url === `${origin}/` ? '1.0' : '0.8'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(`✅ Generated sitemap.xml with ${allUrls.length} URLs`);
console.log(`✅ Generated robots.txt`);

