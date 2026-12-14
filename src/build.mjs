// Generador estático: node src/build.mjs [--check]
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { site } from './site.config.mjs';
import { pages } from './content/pages.mjs';
import { page } from './components/layout.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const warn = [];
const fail = [];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, 'public'), dist, { recursive: true });

// Versión de CSS/JS en la URL: evita que un navegador o CDN sirva estilos antiguos.
globalThis.__ASSET_V = createHash('sha1').update(readFileSync(join(root, 'public/css/styles.css'))).update(readFileSync(join(root, 'public/js/main.js'))).digest('hex').slice(0, 8);

const urls = new Set(['/']);
const outputs = [];
for (const p of pages) {
  const html = page(p);
  const file = p.file ? join(dist, p.file) : join(dist, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  outputs.push({ p, html });
  if (!p.noindex) urls.add(p.path);

  // —— Controles SEO ——
  const tl = [...p.title].length, dl = [...p.description].length;
  if (tl < 45 || tl > 62) warn.push(`${p.path}: title ${tl} car. (objetivo 55-60)`);
  if (dl < 135 || dl > 160) warn.push(`${p.path}: description ${dl} car. (objetivo 145-150)`);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fail.push(`${p.path}: ${h1} <h1> (debe haber 1)`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/ alt="[^"]+"/.test(m[0]) || !/ title="[^"]+"/.test(m[0])) fail.push(`${p.path}: imagen sin alt/title`);
  }
  const hs = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  hs.forEach((h, i) => { if (i && h - hs[i - 1] > 1) fail.push(`${p.path}: salto de encabezado h${hs[i - 1]} → h${h}`); });
}

// Enlaces internos
const known = new Set(pages.map((p) => p.path));
for (const { p, html } of outputs) {
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#]*)(#[^"]*)?"/g)) {
    const href = m[1].split('?')[0];
    if (/\.(css|js|svg|jpg|webp|xml|txt|woff2)$/.test(href)) { if (!existsSync(join(dist, href))) fail.push(`${p.path}: falta ${href}`); continue; }
    if (!known.has(href)) fail.push(`${p.path}: enlace roto ${href}`);
  }
  for (const m of html.matchAll(/(?:src|srcset|href)="(\/img\/[^"\s,]+)/g)) if (!existsSync(join(dist, m[1].split("?")[0]))) fail.push(`${p.path}: falta imagen ${m[1]}`);
}

// sitemap, robots
const base = site.url.replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);
if (site.indexable) writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...urls].map((u) => `  <url><loc>${base}${u}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
// Se deja rastrear (Allow) para que los buscadores lean el noindex; sin Sitemap.
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${site.indexable ? `\nSitemap: ${base}/sitemap.xml\n` : ''}`);

console.log(`✔ ${pages.length} páginas generadas en dist/`);
if (warn.length) console.log('\nAvisos SEO:\n' + warn.map((w) => ' · ' + w).join('\n'));
if (fail.length) { console.error('\n✘ Errores:\n' + [...new Set(fail)].map((w) => ' · ' + w).join('\n')); process.exit(1); }
