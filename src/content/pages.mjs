import { site } from '../site.config.mjs';
import { img, esc, icon, button, ctaMain, ctaPhotos, accordion, faqSchema, sectionHead, pageHero } from '../components/ui.mjs';
import { tallyForm } from '../components/TallyForm.mjs';
import { breadcrumbSchema } from '../components/layout.mjs';
import { readFileSync } from 'node:fs';

const credits = JSON.parse(readFileSync(new URL('./credits.json', import.meta.url)));
const abs = (p) => site.url.replace(/\/$/, '') + p;

const serviceSchema = (name, description, path) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: abs(path),
  provider: { '@id': abs('/#negocio') },
  areaServed: [{ '@type': 'City', name: 'Barcelona' }, { '@type': 'AdministrativeArea', name: 'Cataluña' }, { '@type': 'Country', name: 'España' }],
  availableChannel: { '@type': 'ServiceChannel', serviceUrl: abs(path + '#solicitar') },
});

/* ------------------------------------------------------------------ */
/* Preguntas frecuentes (compartidas entre páginas)                    */
/* ------------------------------------------------------------------ */
const faqHome = [
  { q: '¿La tasación a domicilio tiene algún coste?', a: 'No. La visita y la tasación orientativa son gratuitas y sin compromiso, en Barcelona, en Cataluña y en el resto de España. Solo si necesita un informe de tasación escrito y firmado (para notaría, seguros o un reparto de herencia) acordamos antes el precio del informe.' },
  { q: '¿Compran las piezas directamente?', a: 'Sí. Somos compradores directos: si la pieza o el lote nos interesan, le hacemos una oferta por escrito y, si la acepta, pagamos por transferencia y nos encargamos de la retirada. Si prefiere vender por otra vía, la valoración sigue siendo suya.' },
  { q: '¿Qué antigüedades compran?', a: 'Mobiliario de época, arte modernista, pintura, escultura, joyas antiguas, monedas y billetes de colección, pieles y abrigos de piel, porcelana, relojería, alfombras, espejos, lámparas y objetos de colección. En una herencia nos interesa el conjunto, también las piezas modestas que acompañan a las importantes.' },
  { q: '¿Puedo pedir una primera opinión solo con fotografías?', a: 'Sí. Envíenos fotografías de conjunto y de cada pieza con una referencia de tamaño y le damos una primera orientación. La visita a domicilio sirve para confirmar autenticidad, estado y valor.' },
  { q: '¿Trabajan fuera de Barcelona ciudad?', a: 'Sí. Trabajamos en toda Cataluña —Maresme, Costa Brava, Vallès, Sitges y Penedès, Girona, Tarragona y Lleida— y nos desplazamos por toda España: Aragón, la Comunidad Valenciana, el País Vasco, Navarra, La Rioja, Cantabria y el resto del territorio. Para lotes de cierta entidad, el desplazamiento no tiene coste.' },
];

const faqTasacion = [
  { q: '¿En qué se diferencia una tasación orientativa de un informe de tasación escrito?', a: 'La tasación orientativa es una opinión de valor de mercado, rápida y gratuita. El informe de tasación escrito es un documento, firmado y fundamentado, con descripción, estado, atribución y valor, pensado para notarías, aseguradoras, particiones de herencia o procedimientos con terceros.' },
  { q: '¿Qué debo preparar antes de la visita?', a: 'Reúna las piezas en una zona accesible si es posible y localice cualquier documentación: facturas, certificados, etiquetas de galerías, fotografías antiguas o recuerdos familiares sobre su procedencia. No limpie ni restaure nada antes de la visita: una limpieza mal hecha puede restar valor.' },
  { q: '¿Cuánto tarda la visita?', a: 'Depende del número de piezas. Para unas pocas obras, entre una y dos horas; para una vivienda completa, una jornada o varias visitas. Se lo indicamos al concertar la cita.' },
  { q: '¿Valoran piezas que no sean antiguas?', a: 'Valoramos también diseño del siglo XX, arte moderno y objetos de colección con mercado. Si algo queda fuera de nuestra especialidad, se lo decimos con claridad y, cuando es posible, le orientamos hacia el especialista adecuado.' },
];

const faqHerencias = [
  { q: '¿Compran la herencia completa o solo lo más valioso?', a: 'Preferimos valorar el conjunto de la vivienda, pero no es obligatorio vender todo. Puede venderse un lote completo o solo las piezas que desee; el resto queda en la familia o se destina a otra vía.' },
  { q: '¿Cómo se fija el precio de un lote?', a: 'Valoramos cada pieza por separado según atribución, época, estado y demanda actual, y a partir de ahí ofrecemos un precio global por el lote que se le entrega por escrito. Puede aceptarlo, discutirlo o rechazarlo sin ningún compromiso.' },
  { q: '¿Necesito el acuerdo de todos los herederos?', a: 'Para vender, deben estar de acuerdo todos los titulares de los bienes. Podemos tratar con todos ellos a la vez, o con quien designen, y dejar por escrito qué se compra y a qué precio.' },
  { q: '¿Se encargan de la retirada y el transporte?', a: 'Sí. Si cerramos la compra, organizamos la retirada con embalaje profesional y le dejamos la vivienda despejada en la fecha acordada. Sin coste adicional para usted.' },
  { q: '¿Ofrecen valoración para el reparto o el impuesto de sucesiones?', a: 'Sí, mediante un informe de tasación escrito. Para las cuestiones fiscales concretas le recomendamos contar con su gestor, asesor o notario; nosotros aportamos la valoración técnica de los bienes.' },
];

/* ------------------------------------------------------------------ */
/* Portada                                                             */
/* ------------------------------------------------------------------ */
function home() {
  const statement = ['Cada', 'pieza', 'guarda', 'una', 'historia.', 'La', 'tasamos', 'con', 'rigor', 'y', 'la', 'compramos', 'con', 'respeto.'];
  const stHtml = statement
    .map((w) => `<span class="w${/historia\.|respeto\./.test(w) ? ' em' : ''}">${w}</span>`)
    .join(' ');

  const body = `
<section class="hero" data-enter>
  <div class="wrap hero__grid">
    <div class="hero__copy">
      <p class="eyebrow e1">Nos desplazamos · Barcelona y toda España</p>
      <h1 class="e2">Anticuarios a domicilio en Barcelona <em>y toda España</em></h1>
      <p class="lead e3">Tasamos a domicilio sin coste y compramos antigüedades, monedas y billetes de colección, abrigos de piel, joyas antiguas, arte modernista y herencias completas en Barcelona, Cataluña y toda España.</p>
      <div class="actions e4">${ctaMain()}${ctaPhotos()}</div>
      <p class="hero__fact e4">Visita y tasación gratuitas, sin compromiso de venta</p>
    </div>
    <figure class="hero__media e5">${img('salon-luminoso', { alt: 'Interior luminoso de un anticuario con techos altos, lámparas de época y mobiliario clásico', title: 'Interior luminoso con mobiliario de época y lámparas antiguas', sizes: '(max-width:900px) 100vw, 50vw', eager: true })}</figure>
  </div>
</section>

<section class="statement" aria-label="Nuestra manera de trabajar">
  <div class="wrap"><p>${stHtml}</p><div class="statement__photo photo">${img('tienda-viajes-antiguos', { alt: 'Gran salón señorial con boiserie, espejo, lámpara de cristal y alfombra de época', title: 'Salón señorial con mobiliario y arte de época', sizes: '(max-width:640px) 100vw, 1240px' })}</div></div>
</section>

<section class="section" id="servicios">
  <div class="wrap">
    ${sectionHead('Qué hacemos', 'Tres maneras de ayudarle <em>con sus antigüedades</em>')}
    <div class="cards">
      <a class="card" href="/tasacion-antiguedades-barcelona/">
        <div class="photo">${img('aparador-tallado', { alt: 'Aparador de nogal tallado de finales del siglo XIX con reloj en la cimera', title: 'Tasación de mobiliario antiguo en Barcelona', sizes: '(max-width:900px) 100vw, 33vw' })}</div>
        <div class="card__body"><h3>Tasación gratuita a domicilio</h3><p>Vamos a su casa, examinamos cada pieza y le damos una valoración honesta, con o sin informe de tasación escrito.</p><span class="card__go">Ver cómo tasamos ${icon('arrow', 18)}</span></div>
      </a>
      <a class="card" href="/compra-herencias-cataluna/">
        <div class="photo">${img('armario-vitrina', { alt: 'Armario de marquetería con motivos florales sobre patas torneadas', title: 'Compra de herencias y lotes de antigüedades en Cataluña', sizes: '(max-width:900px) 100vw, 33vw' })}</div>
        <div class="card__body"><h3>Compra de herencias y lotes</h3><p>Valoramos la vivienda completa, hacemos una oferta por escrito, pagamos por transferencia y retiramos las piezas.</p><span class="card__go">Vender una herencia ${icon('arrow', 18)}</span></div>
      </a>
      <a class="card" href="/especialidades/">
        <div class="photo">${img('reloj-dorado-pared', { alt: 'Reloj de sobremesa rococó de bronce con figuras y esfera esmaltada', title: 'Tasación y valoración de relojería y arte antiguo', sizes: '(max-width:900px) 100vw, 33vw' })}</div>
        <div class="card__body"><h3>Tasación y valoración de arte</h3><p>Atribución, estado y valor de mercado de pintura, escultura, joyas antiguas, monedas, pieles y objetos de colección.</p><span class="card__go">Ver especialidades ${icon('arrow', 18)}</span></div>
      </a>
    </div>
  </div>
</section>

<section class="section section--paper" id="especialidades" style="--h:2">
  <div class="wrap">
    ${sectionHead('Especialidades', 'Monedas, pieles, joyas <em>y arte de época</em>', 'Conocemos el mercado catalán y el internacional de cada categoría y sabemos a quién interesa cada pieza.')}
    <div class="mosaic">
      <a class="tile tile--a" href="/monedas-billetes-coleccion-barcelona/">${img('monedas-bronce-vitrina', { alt: 'Monedas antiguas de bronce expuestas en una vitrina', title: 'Monedas y billetes de colección en Barcelona', sizes: '(max-width:900px) 100vw, 50vw' })}<span class="tile__body"><h3>Monedas y billetes de colección</h3><p>Numismática, billetes españoles y extranjeros, álbumes y colecciones completas.</p></span></a>
      <a class="tile tile--b" href="/abrigos-pieles-antiguos-barcelona/">${img('abrigos-piel-percha', { alt: 'Manguito de piel clara de época con colas oscuras', title: 'Compra de abrigos de piel y peletería antigua en Barcelona', sizes: '(max-width:900px) 100vw, 50vw' })}<span class="tile__body"><h3>Pieles y abrigos de piel</h3><p>Visón, astracán, estolas y peletería de época.</p></span></a>
      <a class="tile tile--c" href="/joyas-antiguas-barcelona/">${img('collar-joya-antigua', { alt: 'Broche libélula de época con alas esmaltadas translúcidas y piedras', title: 'Compra de joyas antiguas en Barcelona', sizes: '(max-width:900px) 100vw, 33vw' })}<span class="tile__body"><h3>Joyas antiguas</h3><p>Collares, broches y pulseras de época.</p></span></a>
      <a class="tile tile--d" href="/especialidades/#modernismo">${img('puerta-vidriera-modernista', { alt: 'Puerta modernista con vidriera esmaltada y marco de estuco en Barcelona', title: 'Arte y vidrieras modernistas', sizes: '(max-width:900px) 100vw, 33vw' })}<span class="tile__body"><h3>Arte modernista catalán</h3><p>Vidrieras, mobiliario, cerámica y forja.</p></span></a>
      <a class="tile tile--e" href="/especialidades/#mobiliario">${img('salon-espejos', { alt: 'Salón señorial con espejo dorado, marcos tallados y mobiliario de época', title: 'Mobiliario y espejos de época', sizes: '(max-width:900px) 100vw, 33vw' })}<span class="tile__body"><h3>Mobiliario de época</h3><p>Aparadores, escritorios, vitrinas y espejos.</p></span></a>
    </div>
    <div class="actions" style="justify-content:center">${button('/especialidades/', 'Ver todas las especialidades', 'ghost')}</div>
  </div>
</section>

<section class="section dark" id="metodo">
  <div class="wrap">
    ${sectionHead('Cómo trabajamos', 'De la primera fotografía <em>a la oferta por escrito</em>', 'Un proceso claro, sin presión y sin letra pequeña. Usted decide en cada paso.')}
    <ol class="steps">
      <li class="step"><h3>Nos escribe</h3><p>Cuéntenos qué tiene y envíenos unas fotografías. Le respondemos con una primera orientación.</p></li>
      <li class="step"><h3>Visitamos su casa</h3><p>Concertamos la visita a domicilio en Barcelona o donde esté la herencia. Sin coste.</p></li>
      <li class="step"><h3>Valoramos por escrito</h3><p>Le entregamos la valoración pieza a pieza y, si lo necesita, un informe de tasación firmado.</p></li>
      <li class="step"><h3>Usted decide</h3><p>Si acepta nuestra oferta, pagamos por transferencia y retiramos. Si no, no hay ningún compromiso.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="herencias">
  <div class="wrap split">
    <div class="split__copy">
      <p class="eyebrow">Herencias en Cataluña</p>
      <h2>Una herencia es <em>un momento delicado</em>. La tratamos como tal.</h2>
      <div class="prose"><p>Vaciar o repartir la casa de un familiar exige tacto, tiempo y criterio. Nos ocupamos de valorar cada objeto, de proponerle un precio justo por el conjunto y de dejar la vivienda lista, con la discreción que merece.</p><p>Y si todavía no sabe qué hacer, nuestra <a href="/guia-tasacion-herencias/">guía de tasación de herencias</a> le explica los pasos.</p></div>
      <div class="actions" style="margin-top:6px">${button('/compra-herencias-cataluna/', 'Vender o valorar una herencia', 'primary')}</div>
    </div>
    <div class="split__media photo">${img('puerta-casa-calvet', { alt: 'Puerta de madera tallada con aldaba de bronce junto a azulejos azules en el vestíbulo de Casa Calvet', title: 'Herencias con piezas de arte y carpintería catalana', sizes: '(max-width:900px) 100vw, 50vw' })}</div>
  </div>
</section>

<section class="section section--paper" id="zonas">
  <div class="wrap split split--flip">
    <div class="split__copy">
      <p class="eyebrow">Barcelona, Cataluña y toda España</p>
      <h2>Vamos a donde <em>estén las piezas</em></h2>
      <p class="lead">Nos desplazamos a su domicilio en toda España, con una atención especial a Cataluña, Aragón, la Comunidad Valenciana y el norte peninsular.</p>
      <ul class="chips" aria-label="Zonas de trabajo">${['L\'Eixample', 'Sarrià-Sant Gervasi', 'Pedralbes', 'Gràcia', 'Sitges', 'Girona', 'Tarragona', 'Lleida', 'Aragón', 'Comunidad Valenciana', 'País Vasco', 'Navarra', 'La Rioja', 'Cantabria'].map((z) => `<li>${esc(z)}</li>`).join('')}</ul>
      <div class="actions" style="margin-top:6px">${button('/zonas/', 'Ver todas las zonas', 'ghost', 'pin')}</div>
    </div>
    <div class="split__media photo">${img('tejados-eixample', { alt: 'Vista de Barcelona desde el Park Güell, con una torre de trencadís de Gaudí en primer plano y el mar al fondo', title: 'Tasación de antigüedades en Barcelona y su área', sizes: '(max-width:900px) 100vw, 50vw' })}</div>
  </div>
</section>

<section class="section" id="preguntas">
  <div class="wrap">
    ${sectionHead('Preguntas frecuentes', 'Lo que suelen preguntarnos <em>antes de llamar</em>', '', 'center')}
    ${accordion(faqHome)}
  </div>
</section>

${tallyForm()}`;

  return {
    path: '/',
    title: 'Anticuarios a Domicilio en Barcelona y España | Casa Memoria',
    description:
      'Anticuarios a domicilio en Barcelona y toda España: tasación gratuita en su casa y compra de antigüedades, monedas, pieles, joyas y herencias.',
    body,
    schema: [faqSchema(faqHome)],
    preloadImg: { key: 'salon-luminoso', w: 900, sizes: '(max-width:900px) 100vw, 50vw' },
  };
}

/* ------------------------------------------------------------------ */
/* Tasación                                                            */
/* ------------------------------------------------------------------ */
function tasacion() {
  const path = '/tasacion-antiguedades-barcelona/';
  const trail = [{ href: '/', label: 'Inicio' }, { href: path, label: 'Tasación de antigüedades' }];
  const body = `
${pageHero({
  eyebrow: 'Tasación a domicilio',
  h1: 'Tasación de antigüedades en Barcelona, <em>gratuita y a domicilio</em>',
  lead: 'Tasadores independientes: examinamos sus muebles, cuadros, joyas, relojes, monedas, pieles y objetos de colección en su casa y le damos una valoración honesta, con o sin informe escrito.',
  image: img('aparador-tallado', { alt: 'Aparador de nogal tallado con reloj, ejemplo de mobiliario de época que tasamos a domicilio', title: 'Tasación de mobiliario de época a domicilio en Barcelona', sizes: '(max-width:900px) 100vw, 45vw', eager: true }),
  crumbs: [{ href: path, label: 'Tasación de antigüedades' }],
})}

<section class="section section--paper">
  <div class="wrap split">
    <div class="split__copy">
      <p class="eyebrow">Qué incluye</p>
      <h2>Una valoración <em>con criterio</em>, no una cifra al vuelo</h2>
      <div class="prose">
        <p>Una tasación útil responde a tres preguntas: <strong>qué es</strong> la pieza, <strong>en qué estado</strong> está y <strong>cuánto vale hoy</strong> en el mercado. Examinamos construcción, materiales, marcas, firmas y restauraciones, y los contrastamos con ventas recientes y con el interés real de coleccionistas y casas de subastas.</p>
        <p>Tasamos en toda la ciudad —L'Eixample, Sarrià-Sant Gervasi, Pedralbes, Gràcia o Ciutat Vella— en el resto de Cataluña y de España.</p>
      </div>
    </div>
    <ul class="ticks">
      ${[
        'Visita a domicilio sin coste ni compromiso',
        'Valoración de mercado pieza a pieza, explicada con claridad',
        'Informe de tasación escrito y firmado cuando se necesita',
        'Oferta de compra directa si la pieza nos interesa',
        'Discreción absoluta con la documentación y el inventario',
      ].map((t) => `<li>${icon('check', 18)}<span>${esc(t)}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead('Tres tipos de valoración', 'Elija la que <em>necesita</em>')}
    <div class="cards">
      <div class="card" style="padding:34px 28px">
        <div class="card__body"><h3>Orientativa por fotografías</h3><p>Envíenos fotografías de conjunto y detalle y le damos una primera idea del interés y del rango de valor. Es gratuita.</p></div>
      </div>
      <div class="card" style="padding:34px 28px">
        <div class="card__body"><h3>Tasación a domicilio</h3><p>Visita presencial, examen directo de cada pieza y valoración de mercado. Gratuita y sin compromiso de venta.</p></div>
      </div>
      <div class="card" style="padding:34px 28px">
        <div class="card__body"><h3>Informe de tasación firmado</h3><p>Documento escrito con descripción, estado, atribución y valor, para notaría, seguros, particiones o reclamaciones. Precio acordado de antemano.</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section dark">
  <div class="wrap">
    ${sectionHead('Antes de la visita', 'Cómo preparar <em>su tasación</em>')}
    <ol class="steps">
      <li class="step"><h3>No limpie ni repare</h3><p>Una limpieza o un barniz nuevo pueden restar valor. Deje cada pieza como está.</p></li>
      <li class="step"><h3>Reúna la documentación</h3><p>Facturas, certificados, etiquetas, fotografías antiguas o cualquier dato sobre su procedencia.</p></li>
      <li class="step"><h3>Fotografíe con medidas</h3><p>Una foto de conjunto, otra de cada pieza y de las marcas o firmas, con algo que dé la escala.</p></li>
      <li class="step"><h3>Anote lo que sepa</h3><p>Quién la compró, cuándo y dónde. La historia de la pieza forma parte de su valor.</p></li>
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead('Preguntas frecuentes', 'Sobre la tasación <em>de antigüedades</em>', '', 'center')}
    ${accordion(faqTasacion)}
  </div>
</section>

${tallyForm({ title: 'Solicite su <em>tasación gratuita</em> en Barcelona' })}`;

  return {
    path,
    title: 'Tasación de Antigüedades Gratis en Barcelona | Casa Memoria',
    description:
      'Tasación gratuita a domicilio de antigüedades, joyas, monedas y pieles en Barcelona. Tasadores independientes e informe de tasación firmado si lo necesita.',
    body,
    schema: [breadcrumbSchema(trail), serviceSchema('Tasación de antigüedades a domicilio en Barcelona', 'Tasación gratuita de antigüedades, mobiliario, pintura, joyas antiguas, monedas, pieles y objetos de colección a domicilio en Barcelona y Cataluña.', path), faqSchema(faqTasacion)],
    preloadImg: { key: 'aparador-tallado', w: 900, sizes: '(max-width:900px) 100vw, 45vw' },
  };
}

/* ------------------------------------------------------------------ */
/* Herencias                                                           */
/* ------------------------------------------------------------------ */
function herencias() {
  const path = '/compra-herencias-cataluna/';
  const trail = [{ href: '/', label: 'Inicio' }, { href: path, label: 'Compra de herencias' }];
  const body = `
${pageHero({
  eyebrow: 'Herencias y lotes completos',
  h1: 'Compra de herencias y antigüedades <em>en Barcelona y Cataluña</em>',
  lead: 'Valoramos la vivienda entera, le hacemos una oferta por escrito, pagamos por transferencia y retiramos las piezas. Con tiempo, tacto y total discreción.',
  image: img('armario-vitrina', { alt: 'Armario de marquetería con motivos florales sobre patas torneadas', title: 'Compra de herencias con mobiliario de época en Cataluña', sizes: '(max-width:900px) 100vw, 45vw', eager: true }),
  crumbs: [{ href: path, label: 'Compra de herencias' }],
})}

<section class="section section--paper">
  <div class="wrap split split--flip">
    <div class="split__copy">
      <p class="eyebrow">Por qué elegirnos</p>
      <h2>Un comprador directo <em>que da la cara</em></h2>
      <div class="prose">
        <p>Comprar un lote de herencia no es lo mismo que tasar una pieza suelta. Hay que ver el conjunto, separar lo importante de lo accesorio y entender qué quiere la familia. Por eso trabajamos con una sola persona de referencia, desde la primera visita hasta que la vivienda queda despejada.</p>
        <p>Compramos <strong>mobiliario de época, arte, joyas antiguas, monedas y billetes, pieles, relojería, porcelana, alfombras y objetos de colección</strong>, y nos hacemos cargo de la retirada, el embalaje y el transporte.</p>
      </div>
      <div class="actions" style="margin-top:4px">${ctaMain()}</div>
    </div>
    <div class="split__media photo">${img('puerta-casa-calvet', { alt: 'Puerta de madera noble tallada con aldaba de bronce y azulejos catalanes', title: 'Vender una herencia con piezas de carpintería y arte catalán', sizes: '(max-width:900px) 100vw, 50vw' })}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead('El proceso', 'De la visita a la vivienda <em>despejada</em>')}
    <ol class="steps light-steps">
      <li class="step"><h3>Primera conversación</h3><p>Escuchamos qué ha pasado, qué quiere conservar la familia y qué desea vender.</p></li>
      <li class="step"><h3>Visita e inventario</h3><p>Recorremos la casa, fotografiamos y catalogamos cada pieza de interés.</p></li>
      <li class="step"><h3>Oferta por escrito</h3><p>Le entregamos un precio por el lote, desglosado y sin presiones. Puede pensarlo con calma.</p></li>
      <li class="step"><h3>Pago y retirada</h3><p>Pago por transferencia y retirada con embalaje profesional en la fecha que acordemos.</p></li>
    </ol>
  </div>
</section>

<section class="section dark">
  <div class="wrap split">
    <div class="split__copy">
      <p class="eyebrow">Discreción y claridad</p>
      <h2>Lo que <em>prometemos</em></h2>
      <ul class="ticks">
        ${[
          'Una valoración honesta, aunque la respuesta sea que algo vale poco',
          'Nada se vende ni se retira sin su acuerdo expreso',
          'Trato con todos los herederos, a la vez o con quien designen',
          'Confidencialidad sobre la vivienda, su contenido y su historia',
        ].map((t) => `<li>${icon('check', 18)}<span>${esc(t)}</span></li>`).join('')}
      </ul>
    </div>
    <div class="split__media photo wide">${img('espejo-dorado-bambu', { alt: 'Salón señorial con paneles de tapiz rojo, chimenea de mármol y sofás de época', title: 'Valoración de mobiliario y salones señoriales en herencias', sizes: '(max-width:900px) 100vw, 50vw' })}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead('Preguntas frecuentes', 'Sobre vender <em>una herencia</em>', '', 'center')}
    ${accordion(faqHerencias)}
  </div>
</section>

${tallyForm({ title: 'Cuéntenos <em>su herencia</em>, sin compromiso' })}`;

  return {
    path,
    title: 'Compra de Herencias y Antigüedades en Cataluña | Casa Memoria',
    description:
      'Compramos herencias y lotes de antigüedades en Barcelona, Cataluña y toda España: valoración por escrito, pago por transferencia y retirada incluida.',
    body,
    schema: [breadcrumbSchema(trail), serviceSchema('Compra de herencias y lotes de antigüedades en Cataluña', 'Valoración, oferta por escrito, pago por transferencia y retirada de herencias y lotes de antigüedades en Barcelona y toda Cataluña.', path), faqSchema(faqHerencias)],
    preloadImg: { key: 'armario-vitrina', w: 900, sizes: '(max-width:900px) 100vw, 45vw' },
  };
}

/* ------------------------------------------------------------------ */
/* Especialidades                                                      */
/* ------------------------------------------------------------------ */
function especialidades() {
  const path = '/especialidades/';
  const trail = [{ href: '/', label: 'Inicio' }, { href: path, label: 'Especialidades' }];
  const specs = [
    { id: 'monedas', href: '/monedas-billetes-coleccion-barcelona/', key: 'monedas-expositor', h: 'Monedas y billetes de colección', p: 'Monedas romanas, medievales y modernas, medallas, pesetas y billetes españoles o extranjeros, sueltos o en álbum. Valoramos rareza, conservación, emisión y autenticidad.', chips: ['Numismática', 'Pesetas', 'Billetes', 'Medallas', 'Álbumes y colecciones'], alt: 'Expositor de monedas antiguas con decenas de piezas ordenadas por series' },
    { id: 'pieles', href: '/abrigos-pieles-antiguos-barcelona/', key: 'abrigo-vison', h: 'Pieles y abrigos de piel', p: 'Abrigos, estolas, capas y chaquetas de peletería de época. Miramos la piel, la confección, la casa que lo hizo y el estado del forro para fijar un valor justo.', chips: ['Visón', 'Astracán', 'Estolas', 'Abrigos largos', 'Peletería de época'], alt: 'Abrigo de piel largo de tono miel colgado de una percha' },
    { id: 'joyas', href: '/joyas-antiguas-barcelona/', key: 'brazalete-art-deco', h: 'Joyas antiguas', p: 'Collares, broches, pulseras y pendientes modernistas, Art Déco y de principios del siglo XX. Valoramos el diseño, la época, el taller y el estado del conjunto.', chips: ['Modernista', 'Art Déco', 'Broches', 'Collares', 'Pulseras'], alt: 'Brazalete Art Déco con piedras talladas de colores' },
    { id: 'mobiliario', key: 'espejo-aparador-caoba', h: 'Mobiliario de época y espejos', p: 'Aparadores, consolas, escritorios, vitrinas, sillería y espejos de los siglos XVIII al XX. Miramos la construcción, la madera, los herrajes y las restauraciones para distinguir lo original de lo reformado.', chips: ['Estilo isabelino', 'Alfonsino', 'Art Déco', 'Caoba y nogal', 'Marquetería'], alt: 'Espejo y aparador de caoba tallada con repisas de mármol en un salón de época' },
    { id: 'modernismo', key: 'puerta-vidriera-modernista', h: 'Arte y vidrieras modernistas', p: 'El Modernisme es el corazón del patrimonio decorativo catalán: vidrieras, mobiliario, forja, cerámica y objetos de la Barcelona de 1900. Conocemos a los talleres y a los coleccionistas que los buscan.', chips: ['Vidrieras', 'Mobiliario modernista', 'Forja', 'Azulejería', 'Cerámica'], alt: 'Puerta de vidriera modernista con esmaltes verdes y rojizos' },
    { id: 'relojeria', key: 'reloj-bolsillo-musgo', h: 'Relojería antigua', p: 'Relojes de bolsillo, sobremesa, pared y de caja alta. Valoramos la maquinaria, la marca, la caja y el estado de funcionamiento, que a menudo explican más del precio que la propia estética.', chips: ['Bolsillo', 'Sobremesa', 'Carrillón', 'Pared', 'Cronómetros'], alt: 'Reloj de bolsillo antiguo con esfera blanca de números romanos y subesfera de segundos' },
    { id: 'porcelana', key: 'porcelana-estanteria', h: 'Porcelana, cerámica y vajillas', p: 'Vajillas completas, figuras, jarrones y cerámica popular o de autor. Revisamos marcas de fábrica, sellos y fisuras; en porcelana, una pequeña reparación cambia el valor.', chips: ['Limoges', 'Cerámica de La Bisbal', 'Cerámica catalana', 'Figuras', 'Vajillas'], alt: 'Estantería de una tienda de antigüedades con vajilla y figuras de porcelana' },
    { id: 'alfombras', key: 'alfombra-persa', h: 'Alfombras y tapices', p: 'Alfombras persas, anatolias, caucásicas y tapices europeos. El tejido, los tintes y el estado del anudado deciden el valor: valoramos cada pieza al detalle.', chips: ['Persas', 'Anatolias', 'Caucásicas', 'Tapices'], alt: 'Alfombra persa antigua de campo marfil con decoración floral' },
    { id: 'pintura', key: 'jarrones-art-nouveau', h: 'Pintura, arte decorativo y escultura', p: 'Óleos, acuarelas y grabados; objetos de arte decorativo; bronces y esculturas. Atribución, firma, procedencia y estado de conservación son los cuatro ejes de cada informe.', chips: ['Óleo', 'Grabado', 'Bronce', 'Escultura'], alt: 'Jarrones esmaltados de estilo Art Nouveau sobre un mantel bordado junto a sillones de época' },
  ];
  const body = `
${pageHero({
  eyebrow: 'Lo que valoramos y compramos',
  h1: 'Especialidades: <em>antigüedades, arte y objetos</em> de colección en Barcelona',
  lead: 'Monedas y billetes de colección, pieles, joyas antiguas, arte modernista, mobiliario, pintura, relojería, porcelana y alfombras. Si tiene dudas sobre una pieza, envíenos fotografías.',
  image: img('escalera-modernista', { alt: 'Escalera modernista con barandilla de forja y techo decorado en el interior de una casa de Barcelona', title: 'Arte modernista en una escalera señorial de Barcelona', sizes: '(max-width:900px) 100vw, 45vw', eager: true }),
  crumbs: [{ href: path, label: 'Especialidades' }],
})}

<section class="section section--paper">
  <div class="wrap">
    ${specs
      .map(
        (s) => `<article class="spec" id="${s.id}">
      <div class="spec__media photo">${img(s.key, { alt: s.alt, title: s.h + ' — valoración en Barcelona', sizes: '(max-width:900px) 100vw, 45vw' })}</div>
      <div class="spec__copy">
        <h2>${esc(s.h)}</h2>
        <p class="lead">${esc(s.p)}</p>
        <ul class="chips">${s.chips.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
        ${s.href ? button(s.href, 'Ver cómo valoramos ' + s.h.toLowerCase(), 'text', 'arrow') : button('#solicitar', 'Pedir valoración de esta pieza', 'text', 'arrow')}
      </div>
    </article>`,
      )
      .join('')}
  </div>
</section>

${tallyForm({ title: '¿Tiene una pieza <em>que valorar</em>?' })}`;

  return {
    path,
    title: 'Especialidades: Antigüedades y Arte Modernista | Casa Memoria',
    description:
      'Valoramos y compramos monedas, billetes, pieles, joyas antiguas, mobiliario de época y arte modernista catalán en Barcelona y toda Cataluña.',
    body,
    schema: [breadcrumbSchema(trail)],
    preloadImg: { key: 'escalera-modernista', w: 900, sizes: '(max-width:900px) 100vw, 45vw' },
  };
}

/* ------------------------------------------------------------------ */
/* Zonas                                                               */
/* ------------------------------------------------------------------ */
function zonas() {
  const path = '/zonas/';
  const trail = [{ href: '/', label: 'Inicio' }, { href: path, label: 'Zonas' }];
  const bcn = [["L'Eixample", 'Dreta, Esquerra y Sant Antoni'], ['Sarrià-Sant Gervasi', 'Sarrià, Sant Gervasi, Tres Torres'], ['Pedralbes', 'Les Corts y Pedralbes'], ['Gràcia', 'Vila de Gràcia y Camp d\'en Grassot'], ['Ciutat Vella', 'Gòtic, Born y Raval'], ['Sant Martí y Sants', 'Poblenou, Sants y Montjuïc']];
  const rest = [
    { id: 'costa', h: 'Maresme y Costa Brava', p: 'Casas de veraneo y masías: Sant Andreu de Llavaneres, Mataró, Calella, Tossa de Mar, Cadaqués, Begur o Palafrugell.' },
    { id: 'sitges', h: 'Sitges y Penedès', p: 'Villas modernistas y casas señoriales en Sitges, Vilanova i la Geltrú, Vilafranca del Penedès y Sant Sadurní d\'Anoia.' },
    { id: 'girona', h: 'Girona, Tarragona y Lleida', p: 'Pisos, masías y casas de pueblo en las capitales y comarcas: La Garrotxa, Baix Camp, Segrià, Alt Empordà y Terres de l\'Ebre.' },
  ];
  const regions = [
    { id: 'aragon', h: 'Aragón', p: 'Zaragoza, Huesca, Teruel y sus comarcas: pisos señoriales, casas de pueblo y masías con mobiliario, arte y colecciones.' },
    { id: 'valencia', h: 'Comunidad Valenciana', p: 'Valencia, Alicante y Castellón, la costa y el interior: villas, segundas residencias y viviendas heredadas.' },
    { id: 'norte', h: 'País Vasco, Navarra, La Rioja y Cantabria', p: 'Bilbao, San Sebastián, Vitoria, Pamplona, Logroño y Santander, además de sus comarcas rurales.' },
  ];
  const body = `
${pageHero({
  eyebrow: 'Cobertura en toda España',
  h1: 'Tasadores y anticuarios <em>en Barcelona, Cataluña y toda España</em>',
  lead: 'Visitamos domicilios en Barcelona y Cataluña, y nos desplazamos a Aragón, la Comunidad Valenciana, el País Vasco, Navarra, La Rioja, Cantabria y al resto de España.',
  image: img('tejados-eixample', { alt: 'Vista de Barcelona desde el Park Güell, con una torre de trencadís de Gaudí en primer plano y el mar al fondo', title: 'Tasación de antigüedades en los barrios de Barcelona', sizes: '(max-width:900px) 100vw, 45vw', eager: true }),
  crumbs: [{ href: path, label: 'Zonas' }],
})}

<section class="section section--paper" id="barcelona">
  <div class="wrap split">
    <div class="split__copy">
      <p class="eyebrow">Barcelona ciudad</p>
      <h2>Los barrios <em>donde más tasamos</em></h2>
      <p class="lead">Las casas señoriales del Eixample, de Sarrià-Sant Gervasi o de Pedralbes guardan buena parte del mejor mobiliario y arte de la ciudad. Conocemos esos pisos, esas escaleras y esas colecciones.</p>
    </div>
    <ul class="zones" aria-label="Barrios de Barcelona">${bcn.map(([a, b]) => `<li>${esc(a)}<span>${esc(b)}</span></li>`).join('')}</ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead('Cataluña', 'Una visita <em>donde esté la herencia</em>')}
    <div class="cards">
      ${rest.map((r) => `<div class="card" id="${r.id}" style="padding:34px 28px"><div class="card__body"><h3>${esc(r.h)}</h3><p>${esc(r.p)}</p></div></div>`).join('')}
    </div>
  </div>
</section>

<section class="section section--paper" id="espana">
  <div class="wrap">
    ${sectionHead('Más allá de Cataluña', 'Nos desplazamos <em>por toda España</em>', 'Atendemos con más frecuencia el arco mediterráneo y el norte peninsular, y también viajamos a cualquier otra provincia cuando hay una herencia o una colección que lo merece.')}
    <div class="cards">
      ${regions.map((r) => `<div class="card" id="${r.id}" style="padding:34px 28px"><div class="card__body"><h3>${esc(r.h)}</h3><p>${esc(r.p)}</p></div></div>`).join('')}
    </div>
  </div>
</section>

${tallyForm({ title: 'Dígannos <em>dónde está</em> la pieza o la herencia' })}`;

  return {
    path,
    title: 'Tasación de Antigüedades en Cataluña y España | Casa Memoria',
    description:
      'Tasadores de antigüedades en Barcelona y Cataluña, con desplazamiento a Aragón, Valencia, País Vasco, Navarra, La Rioja, Cantabria y toda España.',
    body,
    schema: [breadcrumbSchema(trail)],
    preloadImg: { key: 'tejados-eixample', w: 900, sizes: '(max-width:900px) 100vw, 45vw' },
  };
}

/* ------------------------------------------------------------------ */
/* Guía                                                                */
/* ------------------------------------------------------------------ */
function guia() {
  const path = '/guia-tasacion-herencias/';
  const trail = [{ href: '/', label: 'Inicio' }, { href: path, label: 'Guía de tasación de herencias' }];
  const body = `
${pageHero({
  eyebrow: 'Guía práctica',
  h1: 'Cómo tasar una herencia <em>con antigüedades en Cataluña</em>',
  lead: 'Los pasos que conviene seguir cuando una vivienda familiar contiene muebles, cuadros, joyas, monedas, abrigos de piel o relojes: qué inventariar, a quién pedir una valoración y qué decisiones se toman en cada fase.',
  image: img('silla-gaudi', { alt: 'Silla de madera de nogal con respaldo en forma de corazón diseñada para Casa Calvet', title: 'Mobiliario catalán de autor en una herencia', sizes: '(max-width:900px) 100vw, 45vw', eager: true }),
  crumbs: [{ href: path, label: 'Guía de tasación de herencias' }],
})}

<section class="section">
  <div class="wrap article">
    <nav class="toc" aria-label="Índice de la guía"><p>En esta guía</p>
      <a href="#inventario">1. Inventariar sin tocar</a>
      <a href="#valorar">2. Valorar con un tasador</a>
      <a href="#decidir">3. Decidir qué se hace</a>
      <a href="#documentar">4. Documentar el reparto</a>
      <a href="#errores">5. Errores frecuentes</a>
    </nav>
    <div class="prose">
      <h2 id="inventario">1. Inventariar sin tocar</h2>
      <p>Antes de mover, limpiar o regalar nada, haga un recorrido completo por la vivienda con el móvil. Fotografíe cada estancia en conjunto y, después, cada pieza de interés: muebles, cuadros, alfombras, relojes, joyas, monedas y billetes, abrigos de piel, porcelana, libros y cualquier objeto que parezca antiguo.</p>
      <ul><li>Incluya detalles: marcas, firmas, sellos, etiquetas o numeración en la parte trasera.</li><li>Ponga una referencia de tamaño: una regla o un objeto conocido.</li><li>Anote lo que la familia sepa sobre cada pieza: quién la compró, cuándo, dónde.</li></ul>
      <div class="callout"><strong>No restaure ni limpie.</strong> Las pátinas, los barnices originales y hasta el polvo forman parte del valor de muchas antigüedades.</div>

      <h2 id="valorar">2. Valorar con un tasador</h2>
      <p>Una valoración de mercado la hace un anticuario o tasador con conocimiento de la categoría. Si el objetivo es repartir, vender o declarar, conviene pedir un informe de tasación escrito: describe cada pieza, su estado y su valor, y puede presentarse ante notaría, aseguradoras o terceros.</p>
      <p>Pida siempre más de una opinión cuando haya piezas importantes, y desconfíe de quien le ofrece un precio global sin haber visto cada objeto.</p>

      <h2 id="decidir">3. Decidir qué se hace</h2>
      <p>Con la valoración en la mano, la familia puede conservar, repartir, donar, vender o subastar. No hay una respuesta única: depende del valor de cada pieza, de los gastos de retirada y de lo que desee cada heredero.</p>
      <ul><li><strong>Conservar o repartir</strong> lo que tiene valor sentimental.</li><li><strong>Vender a un comprador directo</strong> si busca rapidez, pago por transferencia y retirada incluida.</li><li><strong>Subastar</strong> las piezas excepcionales, que pueden alcanzar más valor en una sala especializada.</li></ul>

      <h2 id="documentar">4. Documentar el reparto</h2>
      <p>Si hay varios herederos, deje por escrito qué se vende, a quién y a qué precio, con el acuerdo de todos los titulares. Para las cuestiones fiscales —el impuesto de sucesiones, la valoración de bienes o los plazos— consulte con su gestor, asesor o notario: nosotros aportamos la valoración técnica de los bienes, no el asesoramiento fiscal.</p>

      <h2 id="errores">5. Errores frecuentes</h2>
      <ul><li>Vender «todo el lote» por un precio cerrado sin ver cada pieza valorada.</li><li>Tirar o regalar objetos que parecían viejos y tenían mercado: relojes, joyas, monedas, billetes, abrigos de piel, libros, alfombras.</li><li>Limpiar, pulir o barnizar antes de la tasación.</li><li>Decidir con prisa: una herencia admite tiempo para valorar con calma.</li></ul>
      <div class="callout">¿Quiere que le ayudemos con el inventario o la valoración de una herencia? <a href="#solicitar">Solicite una visita gratuita</a> y le orientamos sin compromiso.</div>
    </div>
  </div>
</section>

${tallyForm({ title: '¿Necesita ayuda <em>con una herencia</em>?' })}`;

  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Cómo tasar una herencia con antigüedades en Cataluña',
    description: 'Guía práctica para inventariar, valorar y repartir una herencia que incluye antigüedades y obras de arte.',
    inLanguage: 'es-ES',
    author: { '@id': abs('/#negocio') },
    publisher: { '@id': abs('/#negocio') },
    mainEntityOfPage: abs(path),
    image: abs('/img/og-casa-memoria.jpg'),
  };
  return {
    path,
    title: 'Guía: Cómo Tasar una Herencia con Antigüedades | Casa Memoria',
    description:
      'Guía práctica para tasar una herencia con antigüedades en Cataluña: inventario, valoración de tasación, venta y reparto, con los errores más habituales.',
    body,
    schema: [breadcrumbSchema(trail), article],
    type: 'article',
    preloadImg: { key: 'silla-gaudi', w: 900, sizes: '(max-width:900px) 100vw, 45vw' },
  };
}

/* ------------------------------------------------------------------ */
/* Quiénes somos                                                       */
/* ------------------------------------------------------------------ */
function despacho() {
  const path = '/despacho/';
  const trail = [{ href: '/', label: 'Inicio' }, { href: path, label: 'Quiénes somos' }];
  const body = `
${pageHero({
  eyebrow: 'Sobre Casa Memoria',
  h1: 'Quiénes somos: <em>anticuarios independientes</em> en Barcelona y toda España',
  lead: 'Somos anticuarios independientes y nos desplazamos por Barcelona y toda España: sin intermediarios, sin local ni escaparates y con una persona de referencia para cada cliente.',
  image: img('reloj-sobremesa-tallado', { alt: 'Reloj de sobremesa inglés de caoba con esfera de latón y remate de bronce', title: 'Relojería antigua de sobremesa en caja de caoba', sizes: '(max-width:900px) 100vw, 45vw', eager: true }),
  crumbs: [{ href: path, label: 'Quiénes somos' }],
})}

<section class="section section--paper">
  <div class="wrap split">
    <div class="split__copy">
      <p class="eyebrow">Nuestra manera de trabajar</p>
      <h2>Rigor de tasador, <em>trato cercano y personal</em></h2>
      <div class="prose">
        <p>Casa Memoria nace de una idea sencilla: quien tiene antigüedades en casa merece un interlocutor serio, que no tenga prisa y que sepa explicar cada cifra. Valoramos, compramos y, si lo prefiere, le orientamos hacia otra vía de venta.</p>
        <p>Trabajamos con tres principios: <strong>honestidad</strong> en la valoración, <strong>claridad</strong> en la oferta y <strong>discreción</strong> con todo lo que vemos en su casa.</p>
      </div>
    </div>
    <ul class="ticks">
      ${['Independientes: no vinculados a galerías ni casas de subastas', 'Valoración explicada pieza a pieza', 'Ofertas siempre por escrito', 'Nos desplazamos y nos ocupamos de la retirada y el embalaje', 'Confidencialidad total'].map((t) => `<li>${icon('check', 18)}<span>${esc(t)}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section dark">
  <div class="wrap">
    ${sectionHead('Método', 'Cuatro criterios <em>para cada pieza</em>')}
    <ol class="steps">
      <li class="step"><h3>Autenticidad</h3><p>Examinamos construcción, materiales, firmas y marcas para confirmar qué es y de cuándo.</p></li>
      <li class="step"><h3>Estado</h3><p>Distinguimos lo original de lo restaurado y cuantificamos su efecto en el valor.</p></li>
      <li class="step"><h3>Procedencia</h3><p>Una buena historia y una documentación clara aumentan el interés del coleccionista.</p></li>
      <li class="step"><h3>Mercado</h3><p>Contrastamos con ventas recientes y con la demanda actual de cada categoría.</p></li>
    </ol>
  </div>
</section>

${tallyForm({ title: 'Hablemos <em>de sus piezas</em>' })}`;

  return {
    path,
    title: 'Quiénes Somos: Anticuarios Independientes | Casa Memoria',
    description:
      'Conozca Casa Memoria: anticuarios independientes que se desplazan por Barcelona y toda España para tasar y comprar, con honestidad, claridad y discreción.',
    body,
    schema: [breadcrumbSchema(trail)],
    preloadImg: { key: 'reloj-sobremesa-tallado', w: 900, sizes: '(max-width:900px) 100vw, 45vw' },
  };
}

/* ------------------------------------------------------------------ */
/* Contacto                                                            */
/* ------------------------------------------------------------------ */
function contacto() {
  const path = '/contacto/';
  const trail = [{ href: '/', label: 'Inicio' }, { href: path, label: 'Contacto' }];
  const body = `
<section class="phero" data-enter>
  <div class="wrap">
    <div class="phero__copy" style="max-width:780px">
      <nav class="crumbs" aria-label="Migas de pan"><ol><li><a href="/">Inicio</a></li><li aria-current="page">Contacto</li></ol></nav>
      <p class="eyebrow e1">Contacto</p>
      <h1 class="e2">Solicite su visita <em>y tasación gratuita</em> en Barcelona</h1>
      <p class="lead e3">Cuéntenos qué quiere valorar y le respondemos con una primera orientación. Si procede, concertamos la visita a domicilio en Barcelona, en cualquier punto de Cataluña o del resto de España.</p>
    </div>
  </div>
</section>
${tallyForm({ title: 'Escríbanos o <em>envíenos fotografías</em>', lead: 'Un solo formulario para todo: tasación de una pieza, valoración de una herencia o compra de un lote. Adjunte fotografías si puede.', height: 820 })}`;
  return {
    path,
    title: 'Contacto y Tasación Gratuita en Barcelona | Casa Memoria',
    description:
      'Solicite una visita y tasación gratuita de antigüedades en Barcelona y Cataluña. Envíe fotografías de sus piezas y reciba una primera orientación.',
    body,
    schema: [breadcrumbSchema(trail), { '@context': 'https://schema.org', '@type': 'ContactPage', url: abs(path), name: 'Contacto — Casa Memoria', isPartOf: { '@id': abs('/#web') } }],
  };
}

/* ------------------------------------------------------------------ */
/* Créditos fotográficos, aviso legal, 404                              */
/* ------------------------------------------------------------------ */
function creditos() {
  const path = '/creditos-fotograficos/';
  const rows = Object.entries(credits)
    .map(([k, c]) => `<tr><td><a class="link" href="${esc(c.url)}" rel="noopener">${esc(c.file)}</a></td><td>${esc(c.author)}</td><td>${esc(c.license)}</td></tr>`)
    .join('');
  const body = `
<section class="section">
  <div class="wrap">
    <header class="shead"><p class="eyebrow">Créditos</p><h1 style="font-size:clamp(2.2rem,4.5vw,3.6rem)">Créditos <em>fotográficos</em></h1><p class="lead">Las fotografías proceden de Wikimedia Commons y se usan bajo sus licencias libres. Las imágenes ilustran categorías de piezas y de interiores; serán sustituidas por fotografías propias.</p></header>
    <div class="credits-wrap"><table class="credits"><thead><tr><th scope="col">Archivo</th><th scope="col">Autoría</th><th scope="col">Licencia</th></tr></thead><tbody>${rows}</tbody></table></div>
  </div>
</section>`;
  return { path, title: 'Créditos Fotográficos y Licencias de Imágenes | Casa Memoria', description: 'Autoría y licencias de las fotografías de Wikimedia Commons utilizadas en el sitio web de Casa Memoria, anticuarios a domicilio en Barcelona y toda España.', body, noindex: true };
}

function legal() {
  const path = '/aviso-legal/';
  const body = `
<section class="section">
  <div class="wrap"><div class="prose" style="margin-inline:auto">
    <p class="eyebrow">Información legal</p>
    <h1 style="font-size:clamp(2.2rem,4.5vw,3.6rem);margin:18px 0 28px">Aviso legal y <em>privacidad</em></h1>
    <h2>Titular del sitio web</h2>
    <p>En cumplimiento del artículo 10 de la Ley 34/2002 (LSSI-CE), se informa de que el titular de este sitio web es:</p>
    <ul>
      <li><strong>Titular:</strong> ${esc(site.owner.name)}, ${esc(site.owner.form)} (nombre comercial: ${esc(site.name)})</li>
      <li><strong>SIREN:</strong> ${esc(site.owner.siren)}</li>
      <li><strong>SIRET:</strong> ${esc(site.owner.siret)}</li>
      <li><strong>IVA intracomunitario:</strong> ${esc(site.owner.vat)}</li>
      <li><strong>Domicilio:</strong> ${esc(site.owner.street)}, ${esc(site.owner.postalCode)} ${esc(site.owner.locality)} (${esc(site.owner.countryName)})</li>
      <li><strong>Correo electrónico:</strong> <a href="mailto:${esc(site.owner.email)}">${esc(site.owner.email)}</a></li>
      <li><strong>Alojamiento web:</strong> ${esc(site.owner.host)}</li>
    </ul>
    <p>Esta es la única dirección asociada al sitio. Casa Memoria no dispone de local ni oficina abierta al público en España: la actividad se presta mediante visitas a domicilio previamente concertadas.</p>
    <h2>Privacidad</h2>
    <p>Los datos que usted facilite mediante el formulario de contacto se utilizarán exclusivamente para responder a su solicitud de tasación o compra. El formulario está gestionado por Tally (tally.so). No cedemos sus datos a terceros ni los usamos con fines publicitarios.</p>
    <h2>Cookies</h2>
    <p>Este sitio no utiliza cookies propias ni de análisis. El formulario de Tally puede utilizar las cookies técnicas necesarias para su funcionamiento.</p>
    <h2>Propiedad intelectual</h2>
    <p>Los textos y el diseño son propiedad del titular. Las fotografías proceden de Wikimedia Commons con licencias libres; consulte los <a href="/creditos-fotograficos/">créditos fotográficos</a>.</p>
  </div></div>
</section>`;
  return { path, title: 'Aviso Legal, Privacidad y Cookies del Sitio | Casa Memoria', description: 'Aviso legal, política de privacidad y uso de cookies del sitio web de Casa Memoria, anticuarios a domicilio en Barcelona y toda España.', body, noindex: true };
}

function notFound() {
  const body = `
<section class="section">
  <div class="wrap" style="text-align:center;display:grid;gap:22px;justify-items:center">
    <p class="eyebrow">Error 404</p>
    <h1>Esta pieza <em>no está en el catálogo</em></h1>
    <p class="lead">La página que busca no existe o ha cambiado de lugar.</p>
    <div class="actions">${button('/', 'Volver al inicio', 'primary')}${button('/especialidades/', 'Ver especialidades', 'ghost')}</div>
  </div>
</section>`;
  return { path: '/404.html', file: '404.html', title: 'Página No Encontrada (404) | Anticuarios Casa Memoria', description: 'La página que busca no existe o ha cambiado de lugar. Vuelva al inicio de Casa Memoria, anticuarios y tasadores de arte en Barcelona y Cataluña.', body, noindex: true };
}


/* ------------------------------------------------------------------ */
/* Páginas de categoría                                                */
/* ------------------------------------------------------------------ */
function categoryPage(c) {
  const trail = [{ href: '/', label: 'Inicio' }, { href: '/especialidades/', label: 'Especialidades' }, { href: c.path, label: c.crumb }];
  const body = `
${pageHero({
  eyebrow: c.eyebrow,
  h1: c.h1,
  lead: c.lead,
  image: img(c.hero.key, { alt: c.hero.alt, title: c.hero.title, sizes: '(max-width:900px) 100vw, 45vw', eager: true }),
  crumbs: [{ href: '/especialidades/', label: 'Especialidades' }, { href: c.path, label: c.crumb }],
})}

<section class="section section--paper">
  <div class="wrap split">
    <div class="split__copy">
      <p class="eyebrow">${esc(c.split.eyebrow)}</p>
      <h2>${c.split.h2}</h2>
      <div class="prose">${c.split.prose.map((t) => `<p>${t}</p>`).join('')}</div>
    </div>
    <div class="split__media photo">${img(c.split.key, { alt: c.split.alt, title: c.split.title, sizes: '(max-width:900px) 100vw, 50vw' })}</div>
  </div>
</section>

<section class="section">
  <div class="wrap split split--flip">
    <div class="split__copy">
      <p class="eyebrow">Qué compramos</p>
      <h2>${c.wants.h2}</h2>
      <ul class="ticks">${c.wants.items.map((t) => `<li>${icon('check', 18)}<span>${esc(t)}</span></li>`).join('')}</ul>
      <div class="actions" style="margin-top:6px">${ctaMain()}</div>
    </div>
    <div class="split__media photo">${img(c.second.key, { alt: c.second.alt, title: c.second.title, sizes: '(max-width:900px) 100vw, 50vw' })}</div>
  </div>
</section>

<section class="section dark">
  <div class="wrap">
    ${sectionHead('Antes de la visita', c.stepsTitle)}
    <ol class="steps">${c.steps.map(([h, t]) => `<li class="step"><h3>${esc(h)}</h3><p>${esc(t)}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead('Preguntas frecuentes', c.faqTitle, '', 'center')}
    ${accordion(c.faq)}
  </div>
</section>

${tallyForm({ title: c.formTitle })}`;
  return {
    path: c.path,
    title: c.title,
    description: c.description,
    body,
    schema: [breadcrumbSchema(trail), serviceSchema(c.serviceName, c.serviceDesc, c.path), faqSchema(c.faq)],
    preloadImg: { key: c.hero.key, w: 900, sizes: '(max-width:900px) 100vw, 45vw' },
  };
}

const monedas = () => categoryPage({
  path: '/monedas-billetes-coleccion-barcelona/', crumb: 'Monedas y billetes',
  title: 'Monedas y Billetes de Colección en Barcelona | Casa Memoria',
  description: 'Valoramos y compramos monedas antiguas, medallas y billetes de colección en Barcelona y Cataluña. Tasación gratuita a domicilio y oferta por escrito.',
  eyebrow: 'Numismática y papel moneda',
  h1: 'Compra de monedas y billetes de colección <em>en Barcelona</em>',
  lead: 'Valoramos y compramos monedas antiguas, medallas y billetes de colección, desde una pieza suelta hasta colecciones completas y álbumes heredados. Tasación gratuita a domicilio.',
  hero: { key: 'monedas-expositor', alt: 'Expositor con decenas de monedas antiguas ordenadas por series', title: 'Colección de monedas antiguas en un expositor' },
  split: { eyebrow: 'Cómo se valora', h2: 'Una colección <em>se valora entera</em>', prose: [
    'El valor de una moneda o un billete depende de su <strong>rareza</strong>, su <strong>estado de conservación</strong>, su emisión y su autenticidad. Revisamos cada pieza con lupa, la comparamos con catálogos y ventas recientes y le explicamos el porqué de cada cifra.',
    'No las limpie: una limpieza casera puede reducir su valor de forma irreversible. Compramos colecciones completas, también cuando forman parte de una herencia.' ],
    key: 'monedas-bronce-vitrina', alt: 'Monedas antiguas de bronce de distintos tamaños expuestas en una vitrina', title: 'Valoración de monedas antiguas de bronce' },
  wants: { h2: 'Del <em>duro</em> al billete de álbum', items: ['Monedas romanas, medievales y modernas', 'Pesetas y billetes españoles de distintas emisiones', 'Billetes extranjeros y papel moneda histórico', 'Medallas, condecoraciones y fichas', 'Álbumes, colecciones y lotes completos'] },
  second: { key: 'billete-antiguo-kronen', alt: 'Billete antiguo de veinte coronas austrohúngaras con retrato femenino', title: 'Billete de colección austrohúngaro de veinte coronas' },
  stepsTitle: 'Cómo preparar <em>su colección</em>',
  steps: [['No las limpie', 'El pulido o los productos químicos dañan la superficie y el valor.'], ['Guárdelas por separado', 'Cada pieza en su funda o sobre, sin roces entre ellas.'], ['Fotografíe anverso y reverso', 'Con luz natural y sin flash, una referencia de tamaño ayuda.'], ['Anote su origen', 'Dónde y cuándo se reunió la colección es parte de su historia.']],
  faqTitle: 'Sobre <em>monedas y billetes</em>',
  faq: [
    { q: '¿Compran colecciones pequeñas o piezas sueltas?', a: 'Sí. Valoramos desde una pieza suelta hasta colecciones completas. Si algo no nos interesa, se lo decimos con claridad y, cuando es posible, le orientamos hacia el especialista adecuado.' },
    { q: '¿Tengo que clasificar la colección antes de la visita?', a: 'No. Nosotros revisamos, ordenamos y catalogamos. Basta con que reúna las piezas y los álbumes en un mismo lugar y no las limpie.' },
    { q: '¿Valoran billetes españoles y extranjeros?', a: 'Sí. Valoramos billetes españoles de distintas épocas y papel moneda extranjero, en cualquier estado de conservación, sueltos o en álbum.' },
  ],
  formTitle: 'Cuéntenos <em>su colección</em>, sin compromiso',
  serviceName: 'Compra y tasación de monedas y billetes de colección en Barcelona',
  serviceDesc: 'Valoración gratuita a domicilio y compra de monedas antiguas, medallas y billetes de colección en Barcelona y Cataluña.',
});

const pieles = () => categoryPage({
  path: '/abrigos-pieles-antiguos-barcelona/', crumb: 'Pieles y abrigos de piel',
  title: 'Compra de Abrigos de Piel en Barcelona | Casa Memoria',
  description: 'Compramos y tasamos abrigos de piel vintage y peletería antigua en Barcelona y Cataluña. Visita gratuita a domicilio y pago por transferencia.',
  eyebrow: 'Peletería de época',
  h1: 'Compra y tasación de abrigos de piel <em>y pieles antiguas en Barcelona</em>',
  lead: 'Valoramos y compramos abrigos de piel vintage, estolas, capas y peletería antigua. Tasación gratuita a domicilio, con total discreción y pago por transferencia.',
  hero: { key: 'abrigos-piel-percha', alt: 'Manguito de piel clara de época con colas oscuras', title: 'Abrigos de piel y peletería de época' },
  split: { eyebrow: 'Cómo se valora', h2: 'Qué mira un <em>peletero</em> en cada abrigo', prose: [
    'El valor de un abrigo de piel depende de la <strong>calidad de la piel</strong>, de su confección y de la casa que lo hizo, de la talla, del estado del forro y de la demanda actual. Los abrigos bien guardados, en armario ventilado, conservan mucho mejor su valor.',
    'Para ciertas especies puede ser necesaria documentación de origen conforme a la normativa vigente; se lo explicamos durante la visita.' ],
    key: 'abrigo-vison', alt: 'Abrigo de piel largo de tono miel colgado de una percha', title: 'Valoración de un abrigo de piel antiguo' },
  wants: { h2: 'De la estola <em>al abrigo largo</em>', items: ['Abrigos largos y chaquetas de visón, astracán y otras pieles', 'Estolas, capas, cuellos y manguitos', 'Prendas de peleteros y casas de moda históricas', 'Abrigos heredados, con o sin etiqueta', 'Complementos de época que acompañan a la herencia'] },
  second: { key: 'manguito-piel-oscura', alt: 'Manguito de piel oscura y brillante de época', title: 'Complementos de peletería para valorar' },
  stepsTitle: 'Cómo preparar <em>sus prendas</em>',
  steps: [['No lo lave ni lo trate', 'La piel es delicada: evite tintorerías y productos de limpieza.'], ['Guárdelo ventilado', 'En funda de tela transpirable, nunca de plástico.'], ['Fotografíe etiqueta y forro', 'La etiqueta de la casa y el estado del forro importan.'], ['Reúna lo que sepa', 'Quién lo llevó, cuándo y dónde se compró.']],
  faqTitle: 'Sobre <em>abrigos de piel</em>',
  faq: [
    { q: '¿Compran abrigos de piel usados o muy antiguos?', a: 'Sí, valoramos prendas de peletería de distintas épocas. El estado de la piel y del forro y la confección determinan el interés; si una prenda no tiene mercado, se lo decimos con honestidad.' },
    { q: '¿Necesito documentación para vender un abrigo de piel?', a: 'En muchos casos no, pero para ciertas especies puede exigirse documentación de origen conforme a la normativa vigente. Lo revisamos durante la visita y le indicamos qué hace falta.' },
    { q: '¿Cómo debo guardar un abrigo de piel heredado?', a: 'En un armario fresco y ventilado, con funda de tela transpirable y sin plástico. Evite la humedad y el sol directo hasta que lo veamos.' },
  ],
  formTitle: 'Envíenos <em>fotografías de sus prendas</em>',
  serviceName: 'Compra y tasación de abrigos de piel y peletería antigua en Barcelona',
  serviceDesc: 'Valoración gratuita a domicilio y compra de abrigos de piel vintage, estolas y peletería antigua en Barcelona y Cataluña.',
});

const joyas = () => categoryPage({
  path: '/joyas-antiguas-barcelona/', crumb: 'Joyas antiguas',
  title: 'Compra de Joyas Antiguas en Barcelona | Casa Memoria',
  description: 'Valoramos y compramos joyas antiguas, broches, collares y pulseras modernistas y Art Déco en Barcelona y Cataluña. Tasación gratuita a domicilio.',
  eyebrow: 'Bijouterie y joyería de época',
  h1: 'Compra y tasación de joyas antiguas <em>en Barcelona</em>',
  lead: 'Valoramos y compramos joyas antiguas: collares, broches, pulseras, pendientes y conjuntos modernistas, Art Déco y de principios del siglo XX. Tasación gratuita a domicilio.',
  hero: { key: 'collar-joya-antigua', alt: 'Broche libélula de época con alas esmaltadas translúcidas y piedras', title: 'Broche modernista de época con esmaltes' },
  split: { eyebrow: 'Cómo se valora', h2: 'El valor <em>está en el diseño</em>', prose: [
    'Una joya antigua se valora por su <strong>época</strong>, su <strong>estilo</strong>, su taller o firma, su estado y su conjunto: el estuche original, los papeles o una fotografía familiar suman. Examinamos el diseño y la factura con lupa y le explicamos qué hace especial cada pieza.',
    'Compramos piezas sueltas, joyeros completos y joyas de herencia, y también bisutería de autor y de casas históricas.' ],
    key: 'brazalete-art-deco', alt: 'Brazalete rígido de época con esmaltes de colores y motivos decorativos', title: 'Valoración de un brazalete esmaltado de época' },
  wants: { h2: 'Del broche <em>al joyero completo</em>', items: ['Joyería modernista y Art Déco', 'Broches, collares, pulseras y pendientes', 'Conjuntos y estuches originales', 'Bisutería de autor y de casas históricas', 'Joyeros y herencias completas'] },
  second: { key: 'broche-perlas', alt: 'Broche modernista de motivo floral con esmaltes verdes, perlas y piedras', title: 'Broche modernista de época con esmaltes' },
  stepsTitle: 'Cómo preparar <em>sus joyas</em>',
  steps: [['No las limpie', 'Evite pulidos y productos: pueden dañar los engastes y la pátina.'], ['Guárdelas por separado', 'Cada pieza en su bolsita o estuche, sin roces.'], ['Conserve estuches y papeles', 'El estuche original y los certificados suman valor.'], ['Fotografíe con luz natural', 'Una foto de conjunto y otra de cada pieza, sin flash.']],
  faqTitle: 'Sobre <em>joyas antiguas</em>',
  faq: [
    { q: '¿Valoran joyas sin marcas ni firma?', a: 'Sí. Muchas joyas antiguas no tienen marcas legibles; se valoran por su diseño, su época y su factura, y por el conjunto al que pertenecen.' },
    { q: '¿Compran piezas sueltas o solo joyeros completos?', a: 'Ambas cosas. Valoramos desde un broche hasta el joyero completo de una herencia y le damos una oferta clara por escrito.' },
    { q: '¿Tasan también bisutería antigua?', a: 'Sí. La bisutería de autor y de casas históricas tiene su propio mercado entre coleccionistas, y la valoramos igual que el resto de joyas.' },
  ],
  formTitle: 'Envíenos <em>fotografías de sus joyas</em>',
  serviceName: 'Compra y tasación de joyas antiguas en Barcelona',
  serviceDesc: 'Valoración gratuita a domicilio y compra de joyas antiguas, broches, collares y pulseras en Barcelona y Cataluña.',
});


/* ------------------------------------------------------------------ */
/* Gracias: destino de la redirección de Tally al enviar el formulario  */
/* ------------------------------------------------------------------ */
function gracias() {
  const body = `
<section class="thanks" data-enter>
  <div class="wrap thanks__wrap">
    <span class="thanks__seal e1" aria-hidden="true">${icon('check', 44)}</span>
    <p class="eyebrow e1">Solicitud enviada</p>
    <h1 class="e2"><em>¡Gracias!</em> Hemos recibido su solicitud</h1>
    <p class="lead e3">Gracias por escribirnos. Su solicitud ya está en nuestras manos y nos pondremos en contacto con usted <strong>lo antes posible</strong>.</p>
    <div class="callout thanks__note e3">
      <p><strong>No hace falta que la envíe de nuevo.</strong> Enviar varias solicitudes puede hacer que nuestras respuestas acaben en la carpeta de spam. Nosotros nos encargamos de contactarle.</p>
    </div>
    <ol class="thanks__steps e4">
      <li><span>1</span><p><strong>Revisamos su solicitud</strong> y las fotografías que haya adjuntado.</p></li>
      <li><span>2</span><p><strong>Le contactamos</strong> por el medio que nos haya indicado.</p></li>
      <li><span>3</span><p><strong>Concertamos la visita</strong> y la tasación gratuita, si procede.</p></li>
    </ol>
    <p class="thanks__tip e4">Mientras tanto, revise de vez en cuando su carpeta de correo no deseado, por si nuestra respuesta llegara allí.</p>
    <div class="actions e4">${button('/', 'Volver al inicio', 'primary')}${button('/especialidades/', 'Ver especialidades', 'ghost')}</div>
  </div>
</section>`;
  return {
    path: '/gracias/',
    title: 'Solicitud Recibida: Gracias por Escribirnos | Casa Memoria',
    description: 'Hemos recibido su solicitud de visita y tasación. No hace falta enviarla de nuevo: nos pondremos en contacto con usted lo antes posible.',
    body,
    noindex: true,
  };
}

export const pages = [home(), tasacion(), herencias(), especialidades(), monedas(), pieles(), joyas(), zonas(), guia(), despacho(), contacto(), creditos(), legal(), gracias(), notFound()];
