import { site, nav } from '../site.config.mjs';
import { esc, icon, imgSrcset, imgUrl } from './ui.mjs';

const abs = (p) => site.url.replace(/\/$/, '') + p;

export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': abs('/#negocio'),
    name: site.name,
    alternateName: `${site.name} Antigüedades`,
    url: abs('/'),
    description:
      'Anticuarios a domicilio en Barcelona y toda España: tasación gratuita en su casa, compra directa de antigüedades y lotes de herencias con pago por transferencia.',
    image: abs('/img/og-casa-bellver.jpg'),
    logo: abs('/favicon.svg'),
    ...(site.email ? { email: site.email } : {}),
    ...(site.phone ? { telephone: site.phone } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.owner.street,
      postalCode: site.owner.postalCode,
      addressLocality: site.owner.locality,
      addressCountry: site.owner.country,
    },
    areaServed: site.areaServed.map((n) => ({ '@type': 'Place', name: n })),
    knowsAbout: [
      'Tasación de antigüedades', 'Tasación de obras de arte', 'Mobiliario de época', 'Arte modernista catalán',
      'Relojería antigua', 'Monedas y billetes de colección', 'Peletería y abrigos de piel', 'Joyas antiguas', 'Porcelana y cerámica', 'Valoración de herencias',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios a domicilio',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tasación gratuita de antigüedades a domicilio' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Compra directa de antigüedades y lotes de herencias' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tasación y valoración de obras de arte' } },
      ],
    },
  };
}

const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': abs('/#web'),
  url: abs('/'),
  name: site.name,
  inLanguage: 'es-ES',
  publisher: { '@id': abs('/#negocio') },
});

export const breadcrumbSchema = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.label,
    item: abs(t.href),
  })),
});

function header(path) {
  const links = nav
    .map((n) => `<li><a class="navlink" href="${n.href}"${path === n.href ? ' aria-current="page"' : ''}>${esc(n.label)}</a></li>`)
    .join('');
  return `<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="header" id="top">
  <div class="wrap header__bar">
    <a class="brand" href="/" aria-label="${esc(site.name)} — inicio">
      <svg class="brand__mark" viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M12 28V12h8.2c3.4 0 5.3 1.7 5.3 4.3 0 1.9-1.1 3.2-2.9 3.8 2.4.5 3.9 2 3.9 4.3 0 3-2.3 3.6-5.9 3.6H12Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
      <span class="brand__text"><span class="brand__name">${esc(site.name)}</span><span class="brand__sub">Anticuarios · Barcelona y toda España</span></span>
    </a>
    <nav class="nav" aria-label="Principal"><ul>${links}</ul></nav>
    ${path === '/gracias/' ? '' : '<a class="btn btn--primary btn--sm header__cta" href="#solicitar"><span>Tasación gratuita</span></a>'}
    <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir el menú"><span></span><span></span></button>
  </div>
  <div class="menu" id="menu" hidden>
    <nav aria-label="Menú móvil"><ul>${links}</ul></nav>
    ${path === '/gracias/' ? '' : `<a class="btn btn--primary" href="#solicitar"><span>${esc(site.mainCta)}</span></a>`}
  </div>
</header>`;
}

function footer(path) {
  return `<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <p class="footer__name">${esc(site.name)}</p>
      <p>Anticuarios independientes: nos desplazamos por Barcelona y toda España para tasar y comprar antigüedades. Sin local de atención al público.</p>
      <p class="footer__ca">Antiquaris · Barcelona i tot Espanya</p>
      <p class="footer__pin">${icon('pin', 18)}<span>Nos desplazamos por Barcelona y toda España</span></p>
    </div>
    <div>
      <p class="footer__h">Servicios</p>
      <ul>
        <li><a href="/tasacion-antiguedades-barcelona/">Tasación a domicilio</a></li>
        <li><a href="/compra-herencias-cataluna/">Compra de herencias</a></li>
        <li><a href="/especialidades/">Especialidades</a></li>
        <li><a href="/monedas-billetes-coleccion-barcelona/">Monedas y billetes</a></li>
        <li><a href="/abrigos-pieles-antiguos-barcelona/">Pieles y abrigos de piel</a></li>
        <li><a href="/joyas-antiguas-barcelona/">Joyas antiguas</a></li>
        <li><a href="/guia-tasacion-herencias/">Guía de herencias</a></li>
        <li><a href="/despacho/">Quiénes somos</a></li>
      </ul>
    </div>
    <div>
      <p class="footer__h">Zonas de desplazamiento</p>
      <ul>
        <li><a href="/zonas/#barcelona">Barcelona ciudad</a></li>
        <li><a href="/zonas/#costa">Maresme y Costa Brava</a></li>
        <li><a href="/zonas/#sitges">Sitges y Penedès</a></li>
        <li><a href="/zonas/#girona">Girona, Tarragona y Lleida</a></li>
        <li><a href="/zonas/#aragon">Aragón y Valencia</a></li>
        <li><a href="/zonas/#espana">Norte y toda España</a></li>
      </ul>
    </div>
    <div>
      <p class="footer__h">Contacto</p>
      <ul>
        <li><a href="${path === '/gracias/' ? '/contacto/' : '#solicitar'}">${esc(site.mainCta)}</a></li>
        <li><a href="/contacto/">Todas las formas de contacto</a></li>
        <li><a href="/aviso-legal/">Aviso legal y privacidad</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer__base">
    <p>© ${new Date().getFullYear()} ${esc(site.name)}</p>
    <p class="credit">Fotografías de <a href="/creditos-fotograficos/">Wikimedia Commons con licencia libre</a>; autoría y licencias detalladas en la página de créditos.</p>
  </div>
</footer>`;
}

export function page({ path, title, description, body, schema = [], ogImage = '/img/og-casa-bellver.jpg', preloadImg, type = 'website', noindex = false }) {
  const url = abs(path);
  const graph = [businessSchema(), websiteSchema(), ...schema];
  const ld = graph.map((g) => `<script type="application/ld+json">${JSON.stringify(g)}</script>`).join('\n');
  // Si la imagen no llega al ancho pedido, se usa el mayor disponible.
  const preW = preloadImg ? (imgSrcset(preloadImg.key).split(',').map((x) => Number(x.trim().split(' ')[1].replace('w', ''))).filter((w) => w <= preloadImg.w).pop() || preloadImg.w) : 0;
  const pre = preloadImg
    ? `<link rel="preload" as="image" href="${imgUrl(preloadImg.key, preW)}" imagesrcset="${imgSrcset(preloadImg.key)}" imagesizes="${preloadImg.sizes}" fetchpriority="high">`
    : '';
  return `<!doctype html>
<html lang="${site.lang}" data-type="service">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="page-type" content="service">
<meta name="site-kind" content="other">
<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">
<meta name="theme-color" content="#3b4128">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es-ES" href="${url}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${abs(ogImage)}">
<meta property="og:image:alt" content="Interior luminoso con mobiliario de época y lámparas antiguas">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/fonts/cormorant-garamond-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/hanken-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${pre}
<link rel="stylesheet" href="/css/styles.css?v=${globalThis.__ASSET_V || ''}">
${ld}
</head>
<body>
${header(path)}
<main id="contenido">
${body}
</main>
<div class="azulejo" aria-hidden="true"></div>
${footer(path)}
<script src="/js/main.js?v=${globalThis.__ASSET_V || ''}" defer></script>
</body>
</html>
`;
}
