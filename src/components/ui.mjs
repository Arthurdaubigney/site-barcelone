import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { site } from '../site.config.mjs';

const manifest = JSON.parse(readFileSync(new URL('../content/images.manifest.json', import.meta.url)));

// URL de imagen con huella del contenido: al cambiar una foto cambia la URL
// y ningún navegador ni CDN sirve la versión anterior desde la caché.
export function imgUrl(key, w) {
  const rel = `/img/${key}-${w}.webp`;
  let v = '';
  try { v = '?v=' + createHash('sha1').update(readFileSync(new URL('../../public' + rel, import.meta.url))).digest('hex').slice(0, 8); } catch { /* sin fichero */ }
  return rel + v;
}

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Imagen responsive (WebP) con alt y title obligatorios. */
export function img(key, { alt, title, sizes = '100vw', eager = false, cls = '', ratio } = {}) {
  const m = manifest[key];
  if (!m) throw new Error(`Imagen desconocida: ${key}`);
  if (!alt) throw new Error(`Falta alt en la imagen ${key}`);
  const srcset = m.widths.map((w) => `${imgUrl(key, w)} ${w}w`).join(', ');
  const mid = m.widths.includes(900) ? 900 : m.widths[m.widths.length - 1];
  const h = Math.round((m.h * mid) / m.w);
  const style = ratio ? ` style="aspect-ratio:${ratio}"` : '';
  return `<img${cls ? ` class="${cls}"` : ''}${style} src="${imgUrl(key, mid)}" srcset="${srcset}" sizes="${sizes}" width="${mid}" height="${h}" alt="${esc(alt)}" title="${esc(title || alt)}" ${
    eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'
  }>`;
}

export const imgSrcset = (key) => {
  const m = manifest[key];
  return m.widths.map((w) => `${imgUrl(key, w)} ${w}w`).join(', ');
};

const icons = {
  arrow: '<path d="M4 10h12M11 5l5 5-5 5"/>',
  camera: '<path d="M3 7.5h3l1.5-2h5L14 7.5h3v8H3z"/><circle cx="10" cy="11.5" r="2.6"/>',
  key: '<circle cx="6.5" cy="10" r="3"/><path d="M9.5 10H17M14 10v3M16.5 10v2"/>',
  home: '<path d="M3 9.5 10 4l7 5.5V16H3z"/><path d="M8 16v-4h4v4"/>',
  scroll: '<path d="M5 4h9a2 2 0 0 1 2 2v9a1.5 1.5 0 0 1-3 0V6"/><path d="M5 4a2 2 0 0 0-2 2v1h3M13 15H7a2 2 0 0 1-2-2V4"/>',
  check: '<path d="m4.5 10.5 3.5 3.5 7.5-8"/>',
  pin: '<path d="M10 17s5-4.6 5-8.5A5 5 0 0 0 5 8.5C5 12.4 10 17 10 17z"/><circle cx="10" cy="8.5" r="1.8"/>',
  chevron: '<path d="M4 6.5L8 10.5L12 6.5"/>',
};
export function icon(name, size = 20) {
  const vb = name === 'chevron' ? '0 0 16 16' : '0 0 20 20';
  return `<svg class="ico" width="${size}" height="${size}" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

/** Botón / enlace. kind: primary | ghost | text */
export const button = (href, label, kind = 'primary', ico = 'arrow') =>
  `<a class="btn btn--${kind}" href="${href}"><span>${esc(label)}</span>${ico ? icon(ico, 18) : ''}</a>`;

export const ctaMain = () => button('#solicitar', site.mainCta, 'primary', 'key');
export const ctaPhotos = () => button('#solicitar', site.photoCta, 'ghost', 'camera');

/** Acordeón (transitions.dev · accordion expand). */
export function accordion(items) {
  return `<div class="faq">${items
    .map(
      (it, i) => `<div class="t-acc" data-open="false">
  <h3 class="faq__q"><button class="t-acc-head" type="button" aria-expanded="false" aria-controls="faq-${i}" id="faq-h-${i}"><span>${esc(it.q)}</span><span class="t-acc-chevron">${icon('chevron', 16)}</span></button></h3>
  <div class="t-acc-panel" id="faq-${i}" role="region" aria-labelledby="faq-h-${i}"><div class="t-acc-panel-inner"><p>${it.a}</p></div></div>
</div>`,
    )
    .join('')}</div>`;
}

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((it) => ({
    '@type': 'Question',
    name: it.q,
    acceptedAnswer: { '@type': 'Answer', text: it.a.replace(/<[^>]+>/g, '') },
  })),
});

/** Cabecera de sección: eyebrow + h2 + intro opcional. */
export const sectionHead = (eyebrow, title, lead = '', cls = '') =>
  `<header class="shead ${cls}"><p class="eyebrow">${esc(eyebrow)}</p><h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</header>`;

/** Foto de página interior: banda con título editorial. */
export function pageHero({ eyebrow, h1, lead, image, crumbs = [] }) {
  const trail = [{ href: '/', label: 'Inicio' }, ...crumbs]
    .map((c, i, a) => (i < a.length - 1 ? `<li><a href="${c.href}">${esc(c.label)}</a></li>` : `<li aria-current="page">${esc(c.label)}</li>`))
    .join('');
  return `<section class="phero" data-enter>
  <div class="wrap phero__grid">
    <div class="phero__copy">
      <nav class="crumbs" aria-label="Migas de pan"><ol>${trail}</ol></nav>
      <p class="eyebrow e1">${esc(eyebrow)}</p>
      <h1 class="e2">${h1}</h1>
      <p class="lead e3">${lead}</p>
      <div class="actions e4">${ctaMain()}${ctaPhotos()}</div>
    </div>
    <figure class="phero__media e5">${image}</figure>
  </div>
</section>`;
}
