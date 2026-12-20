/* The Teacher.ma — page logic: hero sentences, format pages, programmes, level test, contact. */
(function () {
  'use strict';
  var C = window.CONFIG || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- contact links ---------- */
  var phone = String(C.phone || '').replace(/\D/g, '');
  var waUrl = function (text) { return 'https://wa.me/' + phone + (text ? '?text=' + encodeURIComponent(text) : ''); };
  $$('[data-call]').forEach(function (a) { a.href = 'tel:+' + phone; });
  $$('[data-wa]').forEach(function (a) { a.href = waUrl(a.dataset.wa); });

  /* ---------- header, menu, text size ---------- */
  var header = $('header');
  function onScroll() { header.classList.toggle('scrolled', scrollY > 10); }
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  var menu = $('#menu'), nav = $('#navlinks');
  function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Ouvrir le menu'); }
  menu.addEventListener('click', function () {
    if (nav.classList.contains('open')) closeMenu();
    else { nav.classList.add('open'); menu.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-label', 'Fermer le menu'); }
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });
  var root = document.documentElement, tb = $('#tsz'), L = ['', 't1', 't2'], N = ['Aa', 'A+', 'A++'], T = ['normale', 'grande', 'très grande'], z = 0;
  try { z = +localStorage.getItem('tt-sz') || 0; } catch (e) {}
  function applySize() { L.forEach(function (c) { if (c) root.classList.remove(c); }); if (L[z]) root.classList.add(L[z]); tb.textContent = N[z]; tb.setAttribute('aria-label', 'Taille du texte : ' + T[z] + '. Toucher pour changer.'); }
  applySize(); tb.addEventListener('click', function () { z = (z + 1) % 3; applySize(); try { localStorage.setItem('tt-sz', z); } catch (e) {} });

  /* ---------- hero: sentence anatomy ---------- */
  var SENT = [
    { tag: 'Present perfect', ipa: '/ʃiː hæz lɜːnd səʊ mʌtʃ ðɪs jɪə/', t: [['She', 'sujet'], ['has learned', 'present perfect', 1], ['so much', 'complément'], ['this year.', 'repère de temps']] },
    { tag: 'Modal verb', ipa: '/aɪ kən spiːk ˈɪŋ.ɡlɪʃ wɪð ˈkɒn.fɪ.dəns/', t: [['I', 'sujet'], ['can speak', 'modal + verbe', 1], ['English', 'objet'], ['with confidence.', 'manière']] },
    { tag: 'Present continuous', ipa: '/wiː ɑː ˈriː.dɪŋ ə njuː ˈstɔː.ri təˈdeɪ/', t: [['We', 'sujet'], ['are reading', 'be + verbe-ing', 1], ['a new story', 'objet'], ['today.', 'repère de temps']] }
  ];
  var sEl = $('#sentence'), ipa = $('#ipa'), tag = $('#an-tag'), dots = $('#an-dots'), si = 0;
  dots.innerHTML = SENT.map(function () { return '<i></i>'; }).join('');
  function drawSentence() {
    var s = SENT[si];
    sEl.innerHTML = s.t.map(function (p, k) {
      return '<span class="tok' + (p[2] ? ' key' : '') + '" style="--d:' + (k * 0.14) + 's"><span class="w">' + esc(p[0]) + '</span><span class="tick"></span><span class="lab" lang="fr">' + esc(p[1]) + '</span></span>';
    }).join(' ');
    ipa.textContent = s.ipa; tag.textContent = s.tag;
    $$('i', dots).forEach(function (d, k) { d.classList.toggle('on', k === si); });
    sEl.classList.remove('play'); void sEl.offsetWidth; sEl.classList.add('play');
  }
  drawSentence();
  if (!reduce) setInterval(function () {
    sEl.classList.add('leave');
    setTimeout(function () { sEl.classList.remove('leave'); si = (si + 1) % SENT.length; drawSentence(); }, 500);
  }, 5600);

  /* ---------- programmes ---------- */
  var P = [
    { id: 'scolaire', t: 'Anglais scolaire', who: 'Primaire & collège · 7 à 15 ans',
      d: 'Suivre le programme de l’école, comprendre les leçons et réussir les contrôles.',
      chips: ['Vocabulaire du programme', 'Present simple & continuous', 'Compréhension écrite', 'Devoirs & contrôles'],
      ex: '<p class="xk">Extrait de cours</p><h4>Present simple ou present continuous ?</h4><div class="cols"><div><b>Une habitude</b><p lang="en">I <u>play</u> football every Saturday.</p><small>sujet + verbe (+s avec he / she / it)</small><small class="sig">every day · usually · often</small></div><div><b>En ce moment</b><p lang="en">I <u>am playing</u> football now.</p><small>be + verbe-ing</small><small class="sig">now · at the moment · Look!</small></div></div>',
      q: { q: 'Look! The baby ___ .', o: ['sleeps', 'is sleeping', 'sleep'], a: 1, e: '« Look! » = en ce moment, donc present continuous : is sleeping.' } },
    { id: 'bac', t: 'Anglais académique & Bac', who: 'Lycée · tronc commun, 1re et 2e année Bac',
      d: 'Maîtriser les temps, la grammaire du Bac et la méthode du writing pour l’examen.',
      chips: ['Tous les temps', 'Present perfect', 'Voix passive', 'Discours indirect', 'Writing du Bac', 'Compréhension de texte'],
      ex: '<p class="xk">Extrait de cours</p><h4>Le present perfect</h4><div class="tl" aria-hidden="true"><span class="tl-past">passé</span><span class="tl-line"><i class="tl-a"></i><i class="tl-now"></i></span><span class="tl-nowl">maintenant</span></div><p>Une action passée qui a un lien avec le présent. <b>have / has + participe passé</b></p><p lang="en" class="exm">I <u>have lived</u> in Casablanca since 2015.</p><div class="fix"><span class="no" lang="en">I have seen him yesterday.</span><span class="yes" lang="en">I saw him yesterday.</span><small>« yesterday » = moment précis et terminé : on utilise le past simple.</small></div><p class="method"><b>Writing du Bac :</b> introduction · 2 paragraphes argumentés · conclusion. Connecteurs : <span lang="en">Firstly, Moreover, However, In conclusion.</span></p>',
      q: { q: 'She ___ in Rabat since 2020.', o: ['lives', 'has lived', 'lived'], a: 1, e: '« since 2020 » : l’action a commencé dans le passé et continue. Present perfect : has lived.' } },
    { id: 'zero', t: 'Partir de zéro', who: 'Tous âges · aucune base',
      d: 'Les sons, les premiers mots et les premières phrases, sans pression.',
      chips: ['Alphabet & sons', 'Se présenter', 'Nombres & couleurs', 'Premières phrases'],
      ex: '<p class="xk">Extrait de la séance 1</p><h4>Se présenter</h4><ul class="dlg"><li><span lang="en">Hello! My name is Adam.</span><small>Bonjour ! Je m’appelle Adam.</small></li><li><span lang="en">I am eight years old.</span><small>J’ai huit ans.</small></li><li><span lang="en">I live in Casablanca.</span><small>J’habite à Casablanca.</small></li><li><span lang="en">I like football.</span><small>J’aime le football.</small></li></ul><p class="tip"><b>Le son « th »</b> dans <span lang="en">three</span> : la langue entre les dents, puis on souffle.</p>',
      q: { q: '___ name is Sara.', o: ['I', 'My', 'Me'], a: 1, e: '« My » = mon / ma. My name is Sara : je m’appelle Sara.' } },
    { id: 'conv', t: 'Conversation', who: 'Ados & adultes · parler avec aisance',
      d: 'Parler dans des situations réelles, avec une prononciation claire.',
      chips: ['Situations réelles', 'Prononciation', 'Expressions utiles', 'Fluidité'],
      ex: '<p class="xk">Extrait de cours</p><h4>Jeu de rôle : au restaurant</h4><ul class="dlg"><li><span lang="en">Could I have a table for two, please?</span><small>Demander poliment</small></li><li><span lang="en">What would you recommend?</span><small>Demander un conseil</small></li><li><span lang="en">Could we have the bill, please?</span><small>Demander l’addition</small></li></ul><p class="tip"><b>Prononcer « -ed » :</b> <span lang="en">worked</span> /t/ · <span lang="en">played</span> /d/ · <span lang="en">wanted</span> /ɪd/</p>',
      q: { q: 'Which is more polite?', o: ['Give me water.', 'Could I have some water, please?', 'I want water.'], a: 1, e: '« Could I… please? » est la formule polie à utiliser au restaurant ou en voyage.' } }
  ];
  var tabs = $('#ptabs'), panel = $('#ppanel');
  tabs.innerHTML = P.map(function (p, i) { return '<button type="button" role="tab" class="ptab" id="pt-' + p.id + '" aria-selected="' + (i === 0) + '"><b>' + p.t + '</b><span>' + p.who + '</span></button>'; }).join('');
  var tabEls = $$('.ptab', tabs);
  function showProg(i) {
    var p = P[i];
    tabEls.forEach(function (b, k) { b.setAttribute('aria-selected', k === i); });
    panel.innerHTML = '<div class="pmeta"><h3>' + p.t + '</h3><p>' + p.d + '</p><div class="chips">' + p.chips.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div></div>' +
      '<div class="extract">' + p.ex + '</div>' +
      '<div class="try"><p class="xk">À toi de jouer</p><p class="tq" lang="en">' + esc(p.q.q) + '</p><div class="topts">' + p.q.o.map(function (o, k) { return '<button type="button" class="opt" data-k="' + k + '" lang="en">' + esc(o) + '</button>'; }).join('') + '</div><p class="tfb" role="status"></p></div>' +
      '<div class="pfoot"><a class="btn" target="_blank" rel="noopener" href="' + waUrl('Bonjour, je suis intéressé(e) par le programme « ' + p.t + ' » pour mon enfant.') + '">Demander ce programme</a></div>';
    $$('.opt', panel).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = +b.dataset.k;
        $$('.opt', panel).forEach(function (x, n) { x.disabled = true; if (n === p.q.a) x.classList.add('correct'); else if (n === k) x.classList.add('wrong'); });
        $('.tfb', panel).textContent = (k === p.q.a ? 'Bravo ! ' : 'Presque. ') + p.q.e;
      });
    });
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
  }
  tabEls.forEach(function (b, i) {
    b.addEventListener('click', function () { showProg(i); });
    b.addEventListener('keydown', function (e) {
      var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return; e.preventDefault(); var n = (i + d + P.length) % P.length; tabEls[n].focus(); showProg(n);
    });
  });
  showProg(0);
  function goProg(id) { var i = P.map(function (p) { return p.id; }).indexOf(id); if (i < 0) return; showProg(i); $('#programmes').scrollIntoView({ behavior: 'smooth' }); }

  /* ---------- level test ---------- */
  var Q = [
    { lv: 'A1', q: 'My sister ___ ten years old.', o: ['is', 'are', 'am'], a: 0, e: 'Avec he / she / it, le verbe be devient is.' },
    { lv: 'A1', q: 'There are three ___ on the table.', o: ['book', 'books', 'bookes'], a: 1, e: 'Au pluriel, on ajoute -s : books.' },
    { lv: 'A2', q: 'Yesterday we ___ to the beach.', o: ['go', 'went', 'gone'], a: 1, e: 'Yesterday = passé terminé. Past simple de go : went.' },
    { lv: 'A2', q: 'Rabat is ___ than Tangier.', o: ['more big', 'bigger', 'biggest'], a: 1, e: 'Comparatif d’un adjectif court : big → bigger.' },
    { lv: 'B1', q: 'I ___ in Casablanca since 2015.', o: ['live', 'am living', 'have lived'], a: 2, e: 'since + date : present perfect, have lived.' },
    { lv: 'B1', q: 'If it rains tomorrow, we ___ at home.', o: ['stay', 'will stay', 'would stay'], a: 1, e: 'Conditionnel de type 1 : if + présent, will + verbe.' },
    { lv: 'B2', q: 'By the time we arrived, the film ___ .', o: ['started', 'has started', 'had started'], a: 2, e: 'Action antérieure à une autre action passée : past perfect.' },
    { lv: 'B2', q: 'He suggested ___ earlier.', o: ['to leave', 'leaving', 'leave'], a: 1, e: 'suggest est suivi d’un verbe en -ing : suggested leaving.' }
  ];
  var RES = [
    { max: 2, lv: 'A1 · Débutant', p: 'zero', txt: 'Les bases sont à construire. Le programme « Partir de zéro » est le bon point de départ.' },
    { max: 4, lv: 'A2 · Élémentaire', p: 'scolaire', txt: 'Les bases sont là. Le programme « Anglais scolaire » va consolider les temps et le vocabulaire.' },
    { max: 6, lv: 'B1 · Intermédiaire', p: 'bac', txt: 'Bon niveau. Le programme « Anglais académique & Bac » va travailler les temps avancés et l’écrit.' },
    { max: 8, lv: 'B2 · Avancé', p: 'conv', txt: 'Très bon niveau. Le programme « Conversation » va développer l’aisance et la prononciation.' }
  ];
  var quiz = $('#quiz'), qi = 0, score = 0;
  function drawQuiz() {
    if (qi >= Q.length) {
      var r = RES.filter(function (x) { return score <= x.max; })[0];
      quiz.innerHTML = '<div class="qres"><p class="xk">Résultat</p><div class="qscore">' + score + '<span>/' + Q.length + '</span></div><h3>Niveau estimé : ' + r.lv + '</h3><p>' + r.txt + '</p><div class="actions"><button type="button" class="btn btn-solid" id="q-prog">Voir ce programme</button><button type="button" class="btn" id="q-again">Refaire le test</button></div></div>';
      $('#q-prog').onclick = function () { goProg(r.p); };
      $('#q-again').onclick = function () { qi = 0; score = 0; drawQuiz(); $('#q-opts button') && $('#q-opts button').focus(); };
      return;
    }
    var q = Q[qi];
    quiz.innerHTML = '<div class="qhead"><span>Question ' + (qi + 1) + ' / ' + Q.length + '</span><span class="qlv">' + q.lv + '</span></div><div class="qbar"><i style="width:' + (qi / Q.length * 100) + '%"></i></div><p class="qq" lang="en">' + esc(q.q) + '</p><div class="qopts" id="q-opts">' + q.o.map(function (o, k) { return '<button type="button" class="opt" data-k="' + k + '" lang="en">' + esc(o) + '</button>'; }).join('') + '</div><div class="qfoot"><p class="qfb" role="status">Choisis la bonne réponse.</p><button type="button" class="btn" id="q-next" hidden>' + (qi === Q.length - 1 ? 'Voir le résultat' : 'Question suivante') + '</button></div>';
    $$('.opt', quiz).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = +b.dataset.k; if (k === q.a) score++;
        $$('.opt', quiz).forEach(function (x, n) { x.disabled = true; if (n === q.a) x.classList.add('correct'); else if (n === k) x.classList.add('wrong'); });
        $('.qfb', quiz).textContent = (k === q.a ? 'Correct. ' : 'Pas tout à fait. ') + q.e;
        $('.qbar i', quiz).style.width = ((qi + 1) / Q.length * 100) + '%';
        var nx = $('#q-next'); nx.hidden = false; nx.focus();
      });
    });
    $('#q-next').onclick = function () { qi++; drawQuiz(); var f = $('.opt', quiz) || $('#q-prog'); if (f) f.focus(); };
  }
  drawQuiz();

  /* ---------- format pages (#/domicile, #/en-ligne) ---------- */
  var openPage = null, cameByLink = false;
  function show(id) {
    var pg = document.getElementById('page-' + id); if (!pg) return;
    if (openPage && openPage !== pg) openPage.hidden = true;
    openPage = pg; pg.hidden = false; pg.scrollTop = 0;
    root.classList.add('page-open'); if (window.lenis) window.lenis.stop();
    pg.classList.remove('play'); void pg.offsetWidth; pg.classList.add('play');
    var c = $("h2", pg); if (c) c.focus({ preventScroll: true });
  }
  function hide() {
    if (!openPage) return;
    openPage.classList.remove('play'); openPage.hidden = true; openPage = null;
    root.classList.remove('page-open'); if (window.lenis) window.lenis.start();
    var link = $('.format[href="' + location.hash + '"]') || $('.format');
    if (link) link.focus({ preventScroll: true });
  }
  function route() { var m = location.hash.match(/^#\/(domicile|en-ligne)$/); if (m) show(m[1]); else hide(); }
  $$('.format').forEach(function (a) { a.addEventListener('click', function () { cameByLink = true; }); });
  $$('[data-close]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (cameByLink) { cameByLink = false; history.back(); }
      else { history.replaceState(null, '', '#cours'); hide(); $('#cours').scrollIntoView(); }
    });
  });
  addEventListener('hashchange', route);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (openPage) $('[data-close]', openPage).click(); else closeMenu(); } });
  route();

  /* ---------- teacher photo & video ---------- */
  if (C.photo) { var pa = $('#profile-art'); pa.classList.add('has-photo'); pa.style.backgroundImage = "linear-gradient(180deg,transparent 45%,rgba(8,22,60,.85)),url('" + String(C.photo).replace(/['"()]/g, '') + "')"; }
  if (C.video) {
    var v = document.createElement('video'); v.src = C.video; v.controls = true; v.preload = 'metadata'; v.playsInline = true; v.setAttribute('aria-label', 'Vidéo de présentation de Hamza');
    if (C.subtitles) { var tr = document.createElement('track'); tr.kind = 'subtitles'; tr.srclang = 'ar'; tr.label = 'Darija'; tr.src = C.subtitles; tr.default = true; v.appendChild(tr); }
    $('#video-frame').appendChild(v); $('#video').hidden = false;
  }

  /* ---------- contact form ---------- */
  $('#contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(e.currentTarget), goal = String(d.get('goal') || '').trim();
    var msg = 'Bonjour, je souhaite me renseigner sur les cours d’anglais de The Teacher.ma.\n\nPrénom : ' + String(d.get('parent')).trim() + '\nÂge de l’enfant : ' + d.get('age') + '\nFormat : ' + d.get('format') + (goal ? '\nAttentes : ' + goal : '') + '\n\nMerci !';
    var w = window.open(waUrl(msg), '_blank');
    if (w) { try { w.opener = null; } catch (err) {} $('#form-status').textContent = 'WhatsApp s’ouvre : vérifiez puis envoyez votre message.'; }
    else location.href = waUrl(msg);
  });

  /* ---------- footer ---------- */
  $('#year').textContent = new Date().getFullYear();
  $('#share').addEventListener('click', function () {
    var url = location.protocol === 'file:' ? C.website : location.href.split('#')[0];
    if (navigator.share) { navigator.share({ title: 'The Teacher.ma', text: 'Cours particuliers d’anglais', url: url }).catch(function () {}); return; }
    var s = $('#share-status');
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(function () { s.textContent = 'Lien copié.'; }, function () { s.textContent = url; });
    else s.textContent = url;
  });
})();
