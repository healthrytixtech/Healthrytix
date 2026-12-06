// Renders every route to static HTML after `vite build` (client) and `vite build --ssr` (server).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const server = path.join(root, 'dist-server', 'entry-server.js');
const SITE_URL = 'https://healthrytix.com';

const { render, routes, notFoundRoute } = await import(pathToFileURL(server).href);
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

function page(route) {
  const { html, head } = render(route);
  if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
    throw new Error('index.html is missing the <!--app-head--> or <!--app-html--> placeholder');
  }
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
}

for (const route of routes) {
  const out = path.join(dist, route.path, 'index.html');
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, page(route));
  console.log(`prerendered ${route.path}`);
}

await fs.writeFile(path.join(dist, '404.html'), page(notFoundRoute));
console.log('prerendered /404.html');

const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .filter((r) => !r.hidden)
  .map((r) => `  <url><loc>${SITE_URL}${r.path}</loc><lastmod>${today}</lastmod><priority>${r.path === '/' ? '1.0' : '0.8'}</priority></url>`)
  .join('\n');
await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log(`wrote sitemap.xml (${routes.length} urls)`);
await fs.rm(path.join(root, 'dist-server'), { recursive: true, force: true });
