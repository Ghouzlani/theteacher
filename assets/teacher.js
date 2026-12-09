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
    var lenis = new Lenis({ duration: 1.1, anchors: { offset: -88 }, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* hero entrance */
  var copy = $$('.hero-copy > *');
  gsap.set(copy.concat($$('.hero-art, .proof-item')), { opacity: 0 });
  reveal();
  var tl = gsap.timeline({ defaults: { ease: E }, delay: 0.1 });
  tl.fromTo('.hero .eyebrow', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 1 }, 0)
    .fromTo('.hero h1', { opacity: 0, y: 70, clipPath: 'inset(0 0 100% 0)' }, { opacity: 1, y: 0, clipPath: 'inset(0 0 -20% 0)', duration: 1.5 }, 0.08)
    .fromTo(copy.slice(2), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.45)
    .fromTo('.hero-art', { opacity: 0, y: 60, rotate: 3, scale: 0.94 }, { opacity: 1, y: 0, rotate: 0, scale: 1, duration: 1.6 }, 0.2)
    .fromTo('.hero-art .fl', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1, stagger: 0.09, ease: 'back.out(1.7)' }, 0.7)
    .fromTo('.proof-item', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.8);
  var under = $('.hero-art .squiggle');
  if (under && under.getTotalLength) {
    var L = under.getTotalLength();
    gsap.set(under, { strokeDasharray: L, strokeDashoffset: L });
    tl.to(under, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }, 1.1);
  }

  /* 3D tilt on the illustration */
  var art = $('.hero-art');
  if (art && fine) {
    var rx = gsap.quickTo(art, 'rotationX', { duration: 0.9, ease: 'power3' });
    var ry = gsap.quickTo(art, 'rotationY', { duration: 0.9, ease: 'power3' });
    gsap.set(art, { transformPerspective: 1100 });
    art.addEventListener('pointermove', function (e) {
      var r = art.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 9);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 9);
    });
    art.addEventListener('pointerleave', function () { rx(0); ry(0); });
  }

  /* drifting decoration */
  gsap.to('.hero-deco', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-art', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* section headings rise line by line, once fonts are in */
  function heads() {
    $$('main h2').forEach(function (h) {
      if (h.closest('.hero')) return;
      var targets = h;
      if (window.SplitText) {
        var sp = SplitText.create(h, { type: 'lines', mask: 'lines', linesClass: 'tt-line' });
        targets = sp.lines;
      }
      gsap.fromTo(targets, { yPercent: 105 }, { yPercent: 0, duration: 1.3, stagger: 0.1, ease: E, scrollTrigger: { trigger: h, start: 'top 86%', once: true } });
    });
    ScrollTrigger.refresh();
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(heads);

  /* eyebrows and copy */
  $$('main .section .eyebrow, .contact .eyebrow').forEach(function (el) {
    gsap.fromTo(el, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 1, ease: E, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  /* cards arrive in a gentle cascade */
  [['.format', 70], ['.method', 60], ['.jstep', 40], ['.gbtn', 30], ['.faq details', 24], ['.tefl-t span', 14]].forEach(function (g) {
    var els = $$(g[0]);
    if (!els.length) return;
    gsap.set(els, { opacity: 0, y: g[1] });
    ScrollTrigger.batch(els, { start: 'top 90%', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: E }); } });
  });
  [['.profile-art', { x: -50, rotate: -2 }], ['.bio .stats', { y: 40 }], ['.tefl', { y: 40 }], ['.qlinks', { y: 30 }], ['.video-frame', { y: 60, scale: 0.96 }],
   ['.gpanel', { y: 50 }], ['.game', { y: 60, rotate: 2 }], ['.contact', { y: 60, scale: 0.97 }], ['.contact form', { y: 40 }]].forEach(function (g) {
    var el = $(g[0]); if (!el) return;
    var from = Object.assign({ opacity: 0 }, g[1]);
    gsap.fromTo(el, from, { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, duration: 1.4, ease: E, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  /* parallax accents */
  $$('.format .symbol').forEach(function (s) { gsap.fromTo(s, { y: 20 }, { y: -14, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true } }); });
  var mono = $('.monogram');
  if (mono) gsap.fromTo(mono, { y: 30 }, { y: -30, ease: 'none', scrollTrigger: { trigger: '.profile-art', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('.method .num').forEach(function (n) { gsap.fromTo(n, { y: 18, opacity: 0.4 }, { y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: n, start: 'top 95%', end: 'top 60%', scrub: true } }); });
  gsap.fromTo('.ribbon__track', { x: 0 }, { x: -120, ease: 'none', scrollTrigger: { trigger: '.ribbon', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* magnetic buttons */
  if (fine) {
    $$('.btn, .tsz').forEach(function (b) {
      var mx = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'power3' }), my = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'power3' });
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.18); my((e.clientY - r.top - r.height / 2) * 0.28);
      });
      b.addEventListener('pointerleave', function () { mx(0); my(0); });
    });
  }

  /* the floating mobile button steps aside while the form is on screen */
  var cta = $('.mobile-cta');
  if (cta) ScrollTrigger.create({ trigger: '#contact', start: 'top 85%', end: 'bottom top',
    onToggle: function (s) { gsap.to(cta, { yPercent: s.isActive ? 160 : 0, opacity: s.isActive ? 0 : 1, duration: 0.5, ease: 'power3.out' }); } });

  addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
