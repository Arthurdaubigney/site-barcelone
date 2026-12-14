// Configuración central del sitio. Es lo único que hay que tocar para
// poner el sitio en producción (dominio, formulario Tally, contacto).

export const site = {
  name: 'Casa Memoria',
  legalLine: 'Casa Memoria · Anticuarios a domicilio',
  tagline: 'Anticuarios a domicilio en Barcelona y toda España',
  // Página de destino para anuncios: NO se indexa en buscadores (noindex en todas
  // las páginas, sin sitemap y cabecera X-Robots-Tag). Poner true para volver a indexar
  // (y quitar la cabecera X-Robots-Tag de vercel.json).
  indexable: false,

  lang: 'es',
  locale: 'es_ES',

  // ⚠️ Sustituir por el dominio definitivo antes de publicar.
  url: 'https://www.casamemoria.example',

  // ⚠️ Formulario Tally: pegar aquí el ID (la parte final de https://tally.so/r/XXXXXX).
  // Mientras valga 'REEMPLAZAR_FORM_ID' se muestra un marcador elegante.
  tallyFormId: 'q5RXL7',
  // En Tally (Settings → Redirect on completion) poner: {url}/gracias/  → p. ej. https://www.casamemoria.example/gracias/

  // Titular real del sitio (única dirección). No existe local en España:
  // los anticuarios se desplazan a domicilio.
  owner: {
    name: 'François SECULA',
    form: 'empresario individual',
    siren: '529 601 486',
    siret: '529 601 486 00010',
    vat: 'FR51529601486',
    street: '21 rue du Docteur Tassin',
    postalCode: '21200',
    locality: 'Beaune',
    country: 'FR',
    countryName: 'Francia',
    email: 'francoisseculapub@gmail.com',
    host: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, EE. UU.',
  },

  // ⚠️ Añadir cuando existan datos reales (aparecerán en JSON-LD y pie).
  email: null,
  phone: null,

  areaServed: [
    'Barcelona', "L'Eixample", 'Sarrià-Sant Gervasi', 'Pedralbes', 'Gràcia', 'Sitges',
    'Girona', 'Tarragona', 'Lleida', 'Maresme', 'Costa Brava', 'Vallès', 'Penedès',
    'Aragón', 'Zaragoza', 'Comunidad Valenciana', 'Valencia', 'Alicante', 'País Vasco', 'Navarra', 'La Rioja', 'Cantabria', 'España',
  ],

  mainCta: 'Solicitar visita y tasación gratuita',
  photoCta: 'Enviar fotografías para valorar',
};

export const nav = [
  { href: '/tasacion-antiguedades-barcelona/', label: 'Tasación' },
  { href: '/compra-herencias-cataluna/', label: 'Herencias' },
  { href: '/especialidades/', label: 'Especialidades' },
  { href: '/zonas/', label: 'Zonas' },
  { href: '/guia-tasacion-herencias/', label: 'Guía' },
  { href: '/despacho/', label: 'Quiénes somos' },
];
