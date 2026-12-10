import { site } from '../site.config.mjs';
import { esc, icon } from './ui.mjs';

/**
 * Módulo de contacto reutilizable (equivalente a TallyForm.tsx).
 *
 * - Todos los CTA del sitio apuntan a #solicitar, que es este módulo.
 * - Con `tallyFormId` real (src/site.config.mjs) se monta el iframe de Tally,
 *   cargado de forma diferida (main.js carga widgets/embed.js al acercarse).
 * - Mientras el ID sea el marcador, se muestra un panel elegante en su lugar.
 */
export function tallyForm({
  id = 'solicitar',
  eyebrow = 'Visita y tasación gratuita',
  title = 'Cuéntenos qué pieza o qué herencia quiere valorar',
  lead = 'Rellene el formulario o adjunte unas fotografías. Respondemos con una primera orientación y, si procede, concertamos la visita a domicilio sin coste ni compromiso.',
  bullets = [
    'Tasación gratuita a domicilio en Barcelona y toda Cataluña',
    'Fotografías de conjunto y de cada pieza, con una referencia de tamaño',
    'Si la oferta le interesa, pagamos por transferencia; si no, no hay compromiso',
  ],
  height = 720,
} = {}) {
  const ready = site.tallyFormId && site.tallyFormId !== 'REEMPLAZAR_FORM_ID';
  const src = `https://tally.so/embed/${site.tallyFormId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;
  const body = ready
    ? `<iframe data-tally-src="${src}" loading="lazy" width="100%" height="${height}" frameborder="0" marginheight="0" marginwidth="0" title="Formulario de solicitud de visita y tasación gratuita"></iframe>`
    : `<!-- TALLY: poner el ID del formulario en src/site.config.mjs (tallyFormId) y ejecutar "npm run build". -->
      <div class="tally__placeholder" role="note">
        <span class="tally__seal" aria-hidden="true">${icon('scroll', 26)}</span>
        <p class="tally__ph-title">El formulario de solicitud se mostrará aquí</p>
        <p class="tally__ph-text">Configure el identificador de Tally en <code>src/site.config.mjs</code> para activar el formulario de tasación.</p>
      </div>`;

  return `<section class="section section--contact" id="${esc(id)}" aria-labelledby="${esc(id)}-title" data-tally="${ready ? 'ready' : 'placeholder'}">
  <div class="wrap contact">
    <div class="contact__copy">
      <p class="eyebrow">${esc(eyebrow)}</p>
      <h2 id="${esc(id)}-title">${title}</h2>
      <p class="lead">${lead}</p>
      <ul class="ticks">${bullets.map((b) => `<li>${icon('check', 18)}<span>${esc(b)}</span></li>`).join('')}</ul>
    </div>
    <div class="contact__panel">
      <div class="tally" style="--tally-h:${height}px">${body}</div>
    </div>
  </div>
</section>`;
}
