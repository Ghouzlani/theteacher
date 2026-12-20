/* The Teacher.ma — motion layer. Visual only: every word and feature stays in the page's own scripts. */
(function () {
  'use strict';
  var root = document.documentElement;
  var G = !!(window.gsap && window.ScrollTrigger);
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  function reveal() { root.classList.remove('tt-motion'); }
  if (!G || reduce) { reveal(); return; }
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var E = 'expo.out';

  /* smooth scroll, anchors included */
  if (window.Lenis) {
    var lenis = new Lenis({ duration: 1.1, anchors: { offset: -80 }, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* hero entrance: the photo settles, the words rise */
  var copy = $$('.hero-copy > *');
  gsap.set(copy.concat($$('.proof li')), { opacity: 0 });
  reveal();
  gsap.timeline({ defaults: { ease: E }, delay: 0.1 })
    .fromTo('.hero-media img', { scale: 1.16 }, { scale: 1.06, duration: 2.4 }, 0)
    .fromTo(copy, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.3, stagger: 0.12 }, 0.15)
    .fromTo('.proof li', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.7);

  /* gentle parallax on the hero photo */
  gsap.to('.hero-media img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* section headings rise line by line, once fonts are in */
  function heads() {
    $$('main h2').forEach(function (h) {
      var targets = h;
      if (window.SplitText) targets = SplitText.create(h, { type: 'lines', mask: 'lines' }).lines;
      gsap.fromTo(targets, { yPercent: 105 }, { yPercent: 0, duration: 1.3, stagger: 0.1, ease: E, scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });
    ScrollTrigger.refresh();
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(heads);

  /* cards arrive in a gentle cascade */
  [['.format', 60], ['.method', 50], ['.gbtn', 26], ['.faq details', 20], ['.stat', 30]].forEach(function (g) {
    var els = $$(g[0]);
    if (!els.length) return;
    gsap.set(els, { opacity: 0, y: g[1] });
    ScrollTrigger.batch(els, { start: 'top 90%', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: E }); } });
  });
  [['.profile-art', { y: 50 }], ['.tefl', { y: 30 }], ['.gpanel', { y: 40 }], ['.game', { y: 50 }], ['.contact', { y: 50 }]].forEach(function (g) {
    var el = $(g[0]); if (!el) return;
    gsap.fromTo(el, Object.assign({ opacity: 0 }, g[1]), { opacity: 1, y: 0, duration: 1.4, ease: E, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  /* buttons lean softly toward the pointer */
  if (fine) {
    $$('.btn').forEach(function (b) {
      if (b.closest('.mobile-cta')) return;
      var mx = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'power3' }), my = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'power3' });
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.14); my((e.clientY - r.top - r.height / 2) * 0.22);
      });
      b.addEventListener('pointerleave', function () { mx(0); my(0); });
    });
  }

  /* the floating mobile button steps aside on the hero and while the form is on screen */
  var cta = $('.mobile-cta');
  if (cta) {
    var hide = function (on) { gsap.to(cta, { yPercent: on ? 160 : 0, opacity: on ? 0 : 1, duration: 0.5, ease: 'power3.out' }); };
    gsap.set(cta, { yPercent: 160, opacity: 0 });
    ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom 40%', onLeave: function () { hide(false); }, onEnterBack: function () { hide(true); } });
    ScrollTrigger.create({ trigger: '#contact', start: 'top 85%', end: 'bottom top', onToggle: function (s) { hide(s.isActive); } });
  }

  addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
