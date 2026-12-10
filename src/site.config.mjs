// Configuración central del sitio. Es lo único que hay que tocar para
// poner el despacho en producción (dominio, formulario Tally, contacto).

export const site = {
  name: 'Casa Bellver',
  legalLine: 'Casa Bellver · Anticuarios y Tasadores de Arte',
  tagline: 'Anticuarios y tasadores de arte en Barcelona',
  lang: 'es',
  locale: 'es_ES',

  // ⚠️ Sustituir por el dominio definitivo antes de publicar.
  url: 'https://www.casabellver.example',

  // ⚠️ Formulario Tally: pegar aquí el ID (la parte final de https://tally.so/r/XXXXXX).
  // Mientras valga 'REEMPLAZAR_FORM_ID' se muestra un marcador elegante.
  tallyFormId: 'REEMPLAZAR_FORM_ID',
  // En Tally (Settings → Redirect on completion) poner: {url}/gracias/  → p. ej. https://www.casabellver.example/gracias/

  // Dirección pública: solo barrio y ciudad, sin número ni código postal.
  address: {
    locality: 'Barcelona',
    district: "L'Eixample",
    region: 'Cataluña',
    country: 'ES',
  },

  // ⚠️ Añadir cuando existan datos reales (aparecerán en JSON-LD y pie).
  email: null,
  phone: null,

  // Coordenadas aproximadas del centro de L'Eixample (solo para schema.org geo).
  geo: { lat: 41.3917, lng: 2.1649 },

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
  { href: '/despacho/', label: 'El despacho' },
];
