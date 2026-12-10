/* Leucine site: reveal choreography plus one signature moment, the meal resolver.
   Everything here is canned data from three example entries, so no network and no key.
   Motion uses transform and opacity only, and every animated state has a reduced motion path. */
(function () {
  'use strict';

  var lang = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2);
  var tr = lang === 'tr';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MAX_LEU = 5;

  var MEALS = [
    {
      en: 'Two poached eggs on sourdough, half an avocado.',
      tr: 'Ekşi maya ekmek üstünde iki poşe yumurta, yarım avokado.',
      chip: ['Eggs on sourdough', 'Yumurtalı ekmek'],
      parts: [
        ['2 poached eggs', '2 poşe yumurta', 12.4],
        ['2 slices sourdough', '2 dilim ekşi maya', 8.1],
        ['half an avocado', 'yarım avokado', 2.0]
      ],
      kcal: 505,
      leu: 1.8
    },
    {
      en: 'Greek yogurt with oats and berries.',
      tr: 'Yulaf ve meyveli süzme yoğurt.',
      chip: ['Yogurt and oats', 'Yoğurt ve yulaf'],
      parts: [
        ['Greek yogurt, 200 g', 'Süzme yoğurt, 200 g', 20.0],
        ['Oats, 40 g', 'Yulaf, 40 g', 5.2],
        ['Berries, 80 g', 'Meyve, 80 g', 1.2]
      ],
      kcal: 320,
      leu: 2.7
    },
    {
      en: 'Chicken breast with rice and broccoli.',
      tr: 'Tavuk göğsü, pilav ve brokoli.',
      chip: ['Chicken, rice, broccoli', 'Tavuk, pilav, brokoli'],
      parts: [
        ['Chicken breast, 150 g', 'Tavuk göğsü, 150 g', 46.5],
        ['Rice, 180 g', 'Pilav, 180 g', 4.6],
        ['Broccoli, 100 g', 'Brokoli, 100 g', 2.8]
      ],
      kcal: 610,
      leu: 4.2
    }
  ];

  var TEXT = tr
    ? { under: 'Eşiğin altında', inside: 'Aralığın içinde', over: 'Aralığın üstünde' }
    : { under: 'Below the threshold', inside: 'Inside the range', over: 'Above the range' };

  var el = {
    sentence: document.getElementById('sentence-text'),
    caret: document.getElementById('caret'),
    parts: document.getElementById('parts'),
    protein: document.getElementById('protein'),
    kcal: document.getElementById('kcal'),
    leu: document.getElementById('leu'),
    state: document.getElementById('leu-state'),
    dot: document.getElementById('leu-dot'),
    track: document.querySelector('.meter__track'),
    chips: document.getElementById('chips'),
    demo: document.querySelector('.demo')
  };

  function dec(n) {
    var s = (Math.round(n * 10) / 10).toFixed(n % 1 === 0 ? 0 : 1);
    return tr ? s.replace('.', ',') : s;
  }

  function stateOf(leu) {
    if (leu < 2.5) return ['under', TEXT.under];
    if (leu <= 3) return ['inside', TEXT.inside];
    return ['over', TEXT.over];
  }

  function placeDot(leu, animate) {
    if (!el.dot || !el.track) return;
    el.dot.style.transition = animate && !reduced ? '' : 'none';
    var x = (Math.min(leu, MAX_LEU) / MAX_LEU) * el.track.clientWidth;
    el.dot.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
  }

  /* one clock for every number on the card: three properties, one rAF handle */
  var shown = { p: 0, k: 0, l: 0 };
  var raf = null;
  function paint(v) {
    if (el.protein) el.protein.textContent = dec(v.p);
    if (el.kcal) el.kcal.textContent = Math.round(v.k);
    if (el.leu) el.leu.textContent = dec(v.l);
  }
  function countTo(to, ms) {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    var from = { p: shown.p, k: shown.k, l: shown.l };
    if (reduced || ms <= 0) { shown = to; paint(to); return; }
    var start = performance.now();
    (function frame(now) {
      var q = Math.min(1, (now - start) / ms);
      var e = 1 - Math.pow(1 - q, 3);
      shown = { p: from.p + (to.p - from.p) * e, k: from.k + (to.k - from.k) * e, l: from.l + (to.l - from.l) * e };
      paint(shown);
      raf = q < 1 ? requestAnimationFrame(frame) : null;
    })(start);
  }

  var typer = null;
  function type(text, speed) {
    if (typer) clearInterval(typer);
    typer = null;
    if (reduced) { el.sentence.textContent = text; if (el.caret) el.caret.hidden = true; return; }
    el.sentence.textContent = '';
    if (el.caret) el.caret.hidden = false;
    var i = 0;
    typer = setInterval(function () {
      i += 1;
      el.sentence.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(typer);
        typer = null;
        setTimeout(function () { if (el.caret) el.caret.hidden = true; }, 1100);
      }
    }, speed);
  }

  function proteinOf(meal) {
    return meal.parts.reduce(function (s, p) { return s + p[2]; }, 0);
  }

  function renderParts(meal, stagger) {
    el.parts.textContent = '';
    meal.parts.forEach(function (p, i) {
      var li = document.createElement('li');
      var name = document.createElement('span');
      var val = document.createElement('b');
      name.textContent = p[tr ? 1 : 0];
      val.className = 'num';
      val.textContent = dec(p[2]) + ' g';
      li.appendChild(name);
      li.appendChild(val);
      if (stagger && !reduced) {
        li.style.opacity = '0';
        li.style.transform = 'translate3d(0,6px,0)';
        li.style.transition = 'opacity .45s var(--ease), transform .45s var(--ease)';
        li.style.transitionDelay = (i * 90) + 'ms';
      }
      el.parts.appendChild(li);
      if (stagger && !reduced) {
        requestAnimationFrame(function () {
          li.style.opacity = '1';
          li.style.transform = 'none';
        });
      }
    });
  }

  var current = 0;

  /* rows are built up front so the card never changes height; they only fade in on the beat */
  function fadeRowsIn(meal, at) {
    renderParts(meal, false);
    var rows = el.parts.children;
    Array.prototype.forEach.call(rows, function (li) {
      li.style.transition = 'none';
      li.style.opacity = reduced ? '1' : '0';
      li.style.transform = reduced ? 'none' : 'translate3d(0,6px,0)';
    });
    if (reduced) return;
    setTimeout(function () {
      Array.prototype.forEach.call(rows, function (li, i) {
        li.style.transition = 'opacity .45s var(--ease), transform .45s var(--ease)';
        li.style.transitionDelay = (i * 90) + 'ms';
        requestAnimationFrame(function () {
          li.style.opacity = '1';
          li.style.transform = 'none';
        });
      });
    }, at);
  }

  function show(index, withIntro) {
    current = index;
    var meal = MEALS[index];
    var st = stateOf(meal.leu);
    var target = { p: proteinOf(meal), k: meal.kcal, l: meal.leu };

    Array.prototype.forEach.call(el.chips.children, function (b, i) {
      b.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });

    if (withIntro) {
      /* rows keep their height during the intro: clearing them cost 0.18 CLS on desktop */
      var delay = reduced ? 0 : meal[lang].length * 18 + 200;
      fadeRowsIn(meal, delay);
      shown = { p: 0, k: 0, l: 0 };
      paint(shown);
      if (el.state) el.state.textContent = '';
      placeDot(0, false);
      type(meal[lang], 18);
      setTimeout(function () {
        countTo(target, 850);
        placeDot(meal.leu, true);
        setTimeout(function () {
          if (!el.state) return;
          el.state.dataset.state = st[0];
          el.state.textContent = st[1];
        }, reduced ? 0 : 700);
      }, delay);
    } else {
      if (typer) { clearInterval(typer); typer = null; }
      if (el.caret) el.caret.hidden = true;
      el.sentence.textContent = meal[lang];
      renderParts(meal, false);
      countTo(target, reduced ? 0 : 450);
      placeDot(meal.leu, true);
      if (el.state) {
        el.state.dataset.state = st[0];
        el.state.textContent = st[1];
      }
    }
  }

  if (el.chips && el.parts) {
    MEALS.forEach(function (meal, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.textContent = meal.chip[tr ? 1 : 0];
      b.addEventListener('click', function () { show(i, false); });
      el.chips.appendChild(b);
    });

    /* first frame stays resolved, then the card plays its one intro when it is really on screen */
    show(0, false);
    var played = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting || played) return;
        played = true;
        shown = { p: 0, k: 0, l: 0 };
        show(0, true);
        io.disconnect();
      });
    }, { threshold: 0.3 });
    if (el.demo) io.observe(el.demo);

    window.addEventListener('resize', function () { placeDot(MEALS[current].leu, false); }, { passive: true });
  }

  /* reveals */
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      reveal.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.r').forEach(function (n) { reveal.observe(n); });

  /* masthead hairline, one scroll listener on one clock */
  var head = document.querySelector('.masthead');
  var queued = false;
  if (head) {
    window.addEventListener('scroll', function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        head.classList.toggle('is-stuck', window.scrollY > 8);
        queued = false;
      });
    }, { passive: true });
  }
})();
