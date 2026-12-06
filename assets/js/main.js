/* Main behaviour: language switching, animations, navigation, contact form.
   Everything degrades gracefully: without GSAP/Lenis or with reduced motion the site is fully readable. */
(function () {
  'use strict';

  var root = document.documentElement;
  var I18N = window.I18N || {};
  var SITE = window.SITE || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var animOn = hasGSAP && !reduce;
  var lenis = null;
  var current = 'kk';

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function t(key) { var d = I18N[current] || {}; return d[key] != null ? d[key] : ((I18N.en || {})[key] || key); }

  /* ---------------- language ---------------- */
  function detectLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q && I18N[q]) return q;
      var s = localStorage.getItem('lang');
      if (s && I18N[s]) return s;
    } catch (e) { /* storage may be blocked */ }
    return 'kk';
  }

  function splitChars(el) {
    var text = el.textContent;
    el.textContent = '';
    var sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = text;
    var vis = document.createElement('span');
    vis.setAttribute('aria-hidden', 'true');
    text.split('').forEach(function (ch) {
      var s = document.createElement('span');
      s.className = 'char';
      s.textContent = ch === ' ' ? ' ' : ch;
      vis.appendChild(s);
    });
    el.appendChild(sr);
    el.appendChild(vis);
  }

  var errState = { name: '', email: '', message: '' };
  var statusKey = '';

  function applyLang(lang, animateHero) {
    if (!I18N[lang]) lang = 'en';
    current = lang;
    root.lang = lang;
    try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }

    document.title = t('meta.title');
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.description'));
    var og = $('meta[property="og:title"]');
    if (og) og.setAttribute('content', t('meta.title'));

    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var i = pair.indexOf(':');
        el.setAttribute(pair.slice(0, i), t(pair.slice(i + 1)));
      });
    });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });

    var burger = $('#burger');
    if (burger) burger.setAttribute('aria-label', t(burger.getAttribute('aria-expanded') === 'true' ? 'a11y.menuClose' : 'a11y.menu'));

    $$('[data-split]').forEach(splitChars);
    if (animOn) {
      var chars = $$('.hero__title .char');
      if (animateHero) {
        gsap.fromTo(chars, { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.035 });
      } else {
        gsap.set(chars, { yPercent: 0, y: 0 });
      }
    }

    Object.keys(errState).forEach(function (k) { if (errState[k]) setErr(k, errState[k]); });
    if (statusKey) $('#form-status').textContent = t(statusKey);

    if (hasGSAP) { clearTimeout(applyLang._t); applyLang._t = setTimeout(function () { ScrollTrigger.refresh(); }, 120); }
  }

  function setupLinks() {
    var gh = SITE.github || 'https://github.com';
    var a = $('#gh-link'); if (a) a.href = gh;
    var all = $('#all-repos'); if (all) all.href = gh + '?tab=repositories';
    var m = $('#mail-link'); if (m && SITE.email) m.href = 'mailto:' + SITE.email;
    $$('.proj[data-repo]').forEach(function (p) {
      var name = (SITE.repos || {})[p.getAttribute('data-repo')];
      if (name) p.href = gh + '/' + name;
    });
  }

  /* ---------------- smooth scroll ---------------- */
  function scrollToTarget(target) {
    if (lenis) lenis.scrollTo(target, { offset: target === 0 ? 0 : -50, duration: 1.4 });
    else if (target === 0) window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  function initScroll() {
    if (animOn && typeof window.Lenis !== 'undefined') {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var id = a.getAttribute('href');
      if (id === '#top') { e.preventDefault(); scrollToTarget(0); return; }
      var el = id.length > 1 ? document.querySelector(id) : null;
      if (!el) return;
      e.preventDefault();
      closeMenu();
      scrollToTarget(el);
      if (history.replaceState) history.replaceState(null, '', id);
    });

    var bar = $('.progress span');
    function prog() {
      var max = root.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    }
    window.addEventListener('scroll', prog, { passive: true });
    prog();
  }

  /* ---------------- animations ---------------- */
  function initAnimations() {
    if (!animOn) return;
    gsap.registerPlugin(ScrollTrigger);

    var items = $$('[data-reveal]');
    gsap.set(items, { opacity: 0, y: 36 });
    ScrollTrigger.batch(items, {
      start: 'top 90%',
      once: true,
      onEnter: function (batch) { gsap.to(batch, { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', stagger: 0.09, overwrite: true }); }
    });

    var fades = $$('[data-hero-fade]');
    gsap.set(fades, { opacity: 0, y: 24 });
    gsap.to(fades, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.7 });

    gsap.to('.hero__inner', {
      yPercent: 14, opacity: 0.15, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    $$('.timeline li').forEach(function (li) {
      gsap.fromTo(li, { '--dot': 0 }, { '--dot': 1, scrollTrigger: { trigger: li, start: 'top 80%' } });
    });

    // billiard balls react to the pointer
    var card = $('.life__card--big');
    if (card && finePointer) {
      var balls = $$('.ball', card);
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        balls.forEach(function (b, i) {
          var depth = (i + 1) * 14;
          gsap.to(b, { x: -nx * depth * 2, y: -ny * depth * 2, '--dx': nx * -60, '--dy': ny * -60, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
        });
      });
      card.addEventListener('pointerleave', function () { gsap.to(balls, { x: 0, y: 0, '--dx': 0, '--dy': 0, duration: 1.2, ease: 'elastic.out(1,.5)' }); });
    }
  }

  /* ---------------- cursor + magnetic buttons ---------------- */
  function initCursor() {
    if (!finePointer || reduce) return;
    root.classList.add('has-cursor');
    var cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring');
    var x = -100, y = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', function (e) {
      x = e.clientX; y = e.clientY;
      dot.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      cur.classList.toggle('is-active', !!(e.target.closest && e.target.closest('a, button, .card, .proj, input, textarea')));
    }, { passive: true });
    (function loop() {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      requestAnimationFrame(loop);
    })();

    if (hasGSAP) {
      $$('.magnetic').forEach(function (el) {
        el.addEventListener('pointermove', function (e) {
          var r = el.getBoundingClientRect();
          gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.28, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.4, ease: 'power3.out' });
        });
        el.addEventListener('pointerleave', function () { gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,.45)' }); });
      });
    }
  }

  /* ---------------- navigation ---------------- */
  var burger, nav;
  function openMenu() {
    nav.classList.add('open'); burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', t('a11y.menuClose'));
    if (lenis) lenis.stop(); else document.body.style.overflow = 'hidden';
    var main = $('main'), foot = $('footer');
    if (main) main.setAttribute('inert', '');
    if (foot) foot.setAttribute('inert', '');
    var first = $('nav a');
    if (first) setTimeout(function () { first.focus(); }, 60);
  }
  function closeMenu() {
    if (!nav || !nav.classList.contains('open')) return;
    nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', t('a11y.menu'));
    if (lenis) lenis.start(); else document.body.style.overflow = '';
    var main = $('main'), foot = $('footer');
    if (main) main.removeAttribute('inert');
    if (foot) foot.removeAttribute('inert');
    burger.focus();
  }
  function initNav() {
    burger = $('#burger'); nav = $('#nav');
    burger.addEventListener('click', function () { nav.classList.contains('open') ? closeMenu() : openMenu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

    var links = $$('.nav a');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $$('main section[id]').forEach(function (s) { io.observe(s); });
    }
    $$('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang'), true); });
    });
  }

  /* ---------------- contact form ---------------- */
  function setErr(field, key) {
    var map = { name: ['f-name', 'e-name'], email: ['f-email', 'e-email'], message: ['f-msg', 'e-msg'] };
    var input = document.getElementById(map[field][0]);
    var out = document.getElementById(map[field][1]);
    errState[field] = key;
    out.textContent = key ? t(key) : '';
    if (key) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  }

  function initForm() {
    var form = $('#contact-form');
    var status = $('#form-status');
    var fields = { name: $('#f-name'), email: $('#f-email'), message: $('#f-msg') };
    Object.keys(fields).forEach(function (k) {
      fields[k].addEventListener('input', function () { setErr(k, ''); statusKey = ''; status.textContent = ''; });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = fields.name.value.trim(), email = fields.email.value.trim(), msg = fields.message.value.trim();
      var firstBad = null;
      function check(k, ok, key) { setErr(k, ok ? '' : key); if (!ok && !firstBad) firstBad = fields[k]; }
      check('name', name.length >= 2, 'form.errName');
      check('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), 'form.errEmail');
      check('message', msg.length >= 10, 'form.errMessage');
      if (firstBad) { firstBad.focus(); statusKey = ''; status.textContent = ''; return; }

      var to = SITE.email || '';
      var subject = 'Website message from ' + name;
      var body = msg + '\n\n— ' + name + ' (' + email + ')';
      statusKey = 'form.ok';
      status.textContent = t(statusKey);
      window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    try {
      if (animOn) root.classList.add('anim');
      setupLinks();
      applyLang(detectLang(), false);
      initScroll();
      initNav();
      initForm();
      initCursor();
      initAnimations();
      if (animOn) {
        gsap.fromTo($$('.hero__title .char'), { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.04, delay: 0.15 });
      }
    } catch (err) {
      // Never leave content hidden if something fails.
      root.classList.remove('anim');
      $$('[data-reveal],[data-hero-fade],.char').forEach(function (el) { el.style.opacity = ''; el.style.transform = ''; });
      if (window.console) console.error(err);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
