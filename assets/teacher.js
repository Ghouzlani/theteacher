/* The Teacher.ma — motion layer (smooth scroll and gentle reveals). Visual only. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function reveal() { root.classList.remove('tt-motion'); }
  if (!window.gsap || !window.ScrollTrigger || reduce) { reveal(); return; }
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var E = 'expo.out';

  if (window.Lenis) {
    var lenis = new Lenis({ duration: 1.05, anchors: { offset: -76 }, prevent: function (n) { return !!(n.closest && n.closest('.page')); } });
    window.lenis = lenis;
    if (root.classList.contains('page-open')) lenis.stop();
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  var copy = $$('.hero-copy > *');
  gsap.set(copy, { opacity: 0 });
  reveal();
  gsap.timeline({ defaults: { ease: E } })
    .fromTo(copy, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, 0.1)
    .fromTo('.anatomy', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.4 }, 0.25)
    .fromTo('.proof li', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.6);

  function heads() {
    $$('main h2').forEach(function (h) {
      var t = window.SplitText ? SplitText.create(h, { type: 'lines', mask: 'lines' }).lines : h;
      gsap.fromTo(t, { yPercent: 105 }, { yPercent: 0, duration: 1.2, stagger: 0.08, ease: E, scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });
    ScrollTrigger.refresh();
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(heads);

  [['.format', 40], ['.ptab', 20], ['.faq details', 16], ['.facts > div', 24]].forEach(function (g) {
    var els = $$(g[0]); if (!els.length) return;
    gsap.set(els, { opacity: 0, y: g[1] });
    ScrollTrigger.batch(els, { start: 'top 90%', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: E }); } });
  });
  ['.ppanel', '.quiz', '.profile-art', '.contact'].forEach(function (s) {
    gsap.fromTo(s, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.3, ease: E, scrollTrigger: { trigger: s, start: 'top 88%', once: true } });
  });

  var cta = document.querySelector('.mobile-cta');
  if (cta) {
    var hide = function (on) { gsap.to(cta, { yPercent: on ? 160 : 0, opacity: on ? 0 : 1, duration: 0.45, ease: 'power3.out' }); };
    gsap.set(cta, { yPercent: 160, opacity: 0 });
    ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom 30%', onLeave: function () { hide(false); }, onEnterBack: function () { hide(true); } });
    ScrollTrigger.create({ trigger: '#contact', start: 'top 85%', end: 'bottom top', onToggle: function (s) { hide(s.isActive); } });
  }
  addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
