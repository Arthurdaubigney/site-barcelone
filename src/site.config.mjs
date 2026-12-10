// Configuración central del sitio. Es lo único que hay que tocar para
// poner el sitio en producción (dominio, formulario Tally, contacto).

export const site = {
  name: 'Casa Bellver',
  legalLine: 'Casa Bellver · Anticuarios a domicilio',
  tagline: 'Anticuarios a domicilio en Barcelona y toda España',
  lang: 'es',
  locale: 'es_ES',

  // ⚠️ Sustituir por el dominio definitivo antes de publicar.
  url: 'https://www.casabellver.example',

  // ⚠️ Formulario Tally: pegar aquí el ID (la parte final de https://tally.so/r/XXXXXX).
  // Mientras valga 'REEMPLAZAR_FORM_ID' se muestra un marcador elegante.
  tallyFormId: 'REEMPLAZAR_FORM_ID',
  // En Tally (Settings → Redirect on completion) poner: {url}/gracias/  → p. ej. https://www.casabellver.example/gracias/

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
  email: 'francoisseculapub@gmail.com',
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
