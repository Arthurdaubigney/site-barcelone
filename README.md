# Casa Memoria — Anticuarios y Tasadores de Arte (Barcelona)

Sitio escaparate estático, sin dependencias en el cliente, pensado para SEO local (Barcelona y Cataluña) y velocidad.

## Uso

```bash
npm install        # solo para regenerar fuentes; el build no necesita dependencias
npm run build      # genera dist/ (HTML, robots.txt y, si `indexable: true`, sitemap.xml) y valida SEO y enlaces
npm run preview    # http://localhost:4173
```

`dist/` está versionado y listo para publicar en cualquier hosting estático (Netlify, Cloudflare Pages, GitHub Pages…).

## Antes de publicar

Todo se configura en `src/site.config.mjs`:

0. Indexación: `indexable: false` en `src/site.config.mjs` (por defecto) mantiene el sitio fuera de Google (noindex en todas las páginas, sin sitemap, cabecera `X-Robots-Tag` en `vercel.json`).
1. `url`: dominio definitivo (canónicas, sitemap, JSON-LD).
2. `tallyFormId`: ID del formulario Tally (`https://tally.so/r/XXXXXX` → `XXXXXX`). Hasta entonces se muestra un marcador.
3. En Tally, **Settings → Redirect on completion**, apuntar a `https://<su-dominio>/gracias/` (página de confirmación, `noindex`).
4. `email` / `phone`: opcionales; se incorporan al JSON-LD cuando existan.
4. Completar el aviso legal (`src/content/pages.mjs`, función `legal`) con razón social y NIF.
5. Sustituir las fotografías de Wikimedia Commons (stand-ins, ver `/creditos-fotograficos/`) por fotografías propias.

## Estructura

- `src/components/` — `layout.mjs` (cabecera, pie, `<head>`, JSON-LD), `ui.mjs` (imagen responsive, botones, acordeón), `TallyForm.mjs` (módulo de contacto reutilizable, ancla `#solicitar`).
- `src/content/pages.mjs` — contenido de las 11 páginas; `credits.json` — atribuciones de las imágenes.
- `public/` — CSS, JS (~3 KB), fuentes autoalojadas y WebP responsive.
- `src/build.mjs` — generador; falla si hay un `h1` duplicado, imagen sin `alt`/`title`, salto de encabezado o enlace roto.

## SEO incluido

Un `h1` por página, jerarquía h2/h3 estricta, `title` y `meta description` únicos, canonical, Open Graph, JSON-LD (`AntiqueStore` + `ProfessionalService`, `Service`, `FAQPage`, `Article`, `BreadcrumbList`), sitemap y robots.
