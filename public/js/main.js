/* Casa Memoria — comportamiento mínimo (sin dependencias). */
(function () {
  'use strict';
  var doc = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Cabecera: filete al hacer scroll */
  var header = doc.querySelector('.header');
  function onScroll() { header.classList.toggle('is-stuck', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Menú móvil */
  var burger = doc.querySelector('.burger');
  var menu = doc.getElementById('menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar el menú' : 'Abrir el menú');
    doc.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add('is-open'); });
    } else {
      menu.classList.remove('is-open');
      setTimeout(function () { if (burger.getAttribute('aria-expanded') === 'false') menu.hidden = true; }, 260);
    }
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); } });
  window.matchMedia('(min-width: 1061px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* Acordeón (transitions.dev · accordion expand) */
  doc.querySelectorAll('.t-acc').forEach(function (acc) {
    var head = acc.querySelector('.t-acc-head');
    head.addEventListener('click', function () {
      var open = acc.getAttribute('data-open') === 'true';
      acc.setAttribute('data-open', String(!open));
      head.setAttribute('aria-expanded', String(!open));
    });
  });

  /* Momento: enunciado cuyas palabras se iluminan al leerlo */
  var st = doc.querySelector('.statement');
  if (st) {
    var words = st.querySelectorAll('.w');
    if (reduce || !('IntersectionObserver' in window)) {
      st.classList.add('is-static');
    } else {
      var ticking = false;
      var update = function () {
        ticking = false;
        var r = st.getBoundingClientRect();
        var vh = window.innerHeight;
        var p = (vh * 0.78 - r.top) / (r.height * 0.7 + vh * 0.2);
        p = Math.max(0, Math.min(1, p));
        var n = Math.round(p * words.length);
        for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < n);
      };
      var req = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
      new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { window.addEventListener('scroll', req, { passive: true }); req(); }
        else window.removeEventListener('scroll', req);
      }, { rootMargin: '10% 0px' }).observe(st);
    }
  }

  /* Tally: carga el script oficial solo cuando el módulo se acerca a la pantalla */
  var tally = doc.querySelector('[data-tally="ready"]');
  if (tally) {
    var load = function () {
      if (window.__tallyLoaded) return;
      window.__tallyLoaded = true;
      var s = doc.createElement('script');
      s.src = 'https://tally.so/widgets/embed.js';
      s.async = true;
      s.onload = function () { if (window.Tally) window.Tally.loadEmbeds(); };
      s.onerror = function () {
        tally.querySelectorAll('iframe[data-tally-src]').forEach(function (f) { f.src = f.dataset.tallySrc; });
      };
      doc.body.appendChild(s);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { load(); io.disconnect(); } }, { rootMargin: '600px 0px' });
      io.observe(tally);
    } else load();
  }
})();
