/* AurainStuben – Interaktionen (vanilla JS, ohne Abhängigkeiten) */
(function () {
  'use strict';
  /* Progressive Enhancement: markiert aktives JS, damit .reveal nur dann ausgeblendet wird */
  document.documentElement.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky Header ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile Menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.mobile-menu');
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('open');
    document.body.classList.remove('menu-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var first = menu.querySelector('a, button');
        if (first) setTimeout(function () { first.focus(); }, 60);
      } else {
        toggle.focus();
      }
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); toggle.focus(); }
    });
    /* Fokus-Falle im offenen Menü */
    menu.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !menu.classList.contains('open')) return;
      var f = menu.querySelectorAll('a[href], button');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Speisekarte: Sticky-Kategorienavigation ---------- */
  var menuNav = document.querySelector('.menu-nav');
  if (menuNav) {
    var scroller = menuNav.querySelector('[data-menu-tabs]');
    var links = Array.prototype.slice.call(menuNav.querySelectorAll('.menu-nav__tabs a'));
    var targets = links
      .map(function (l) { return document.querySelector(l.getAttribute('href')); })
      .filter(Boolean);

    /* Verlauf-Hinweise links/rechts abhängig von der Scrollposition */
    function updateEdges() {
      if (!scroller) return;
      var max = scroller.scrollWidth - scroller.clientWidth;
      menuNav.classList.toggle('at-start', scroller.scrollLeft <= 1);
      menuNav.classList.toggle('at-end', max <= 1 || scroller.scrollLeft >= max - 1);
    }
    if (scroller) {
      scroller.addEventListener('scroll', updateEdges, { passive: true });
      window.addEventListener('resize', updateEdges);
      updateEdges();
    }

    /* Aktive Kategorie mittig in die Leiste scrollen (nur die Leiste, nie die Seite) */
    function centerTab(link) {
      if (!scroller || !link) return;
      var lr = link.getBoundingClientRect();
      var sr = scroller.getBoundingClientRect();
      var max = scroller.scrollWidth - scroller.clientWidth;
      var to = scroller.scrollLeft + (lr.left - sr.left) - (sr.width - lr.width) / 2;
      to = Math.max(0, Math.min(to, max));
      if (Math.abs(to - scroller.scrollLeft) < 4) return;
      if (scroller.scrollTo) scroller.scrollTo({ left: to, behavior: reduceMotion ? 'auto' : 'smooth' });
      else scroller.scrollLeft = to;
    }

    var currentId = null;
    function setActive(id) {
      if (id === currentId) return;
      currentId = id;
      links.forEach(function (l) {
        var on = l.getAttribute('href') === id;
        l.classList.toggle('active', on);
        if (on) { l.setAttribute('aria-current', 'true'); centerTab(l); }
        else { l.removeAttribute('aria-current'); }
      });
    }

    /* Erkennung per IntersectionObserver:
       Der Beobachtungsbereich wird auf eine 1px-Linie direkt UNTER der Kategorienleiste
       zusammengezogen. So ist immer genau die Kategorie aktiv, die gerade unter der
       Leiste steht – ohne Flackern und ohne Scroll-Events. */
    if ('IntersectionObserver' in window && targets.length) {
      var spy = null;
      function buildSpy() {
        if (spy) spy.disconnect();
        var nav = menuNav.getBoundingClientRect();
        /* Linie knapp unter der Leiste – und unter der Landeposition (scroll-margin-top: 140px),
           damit eine angeklickte Kategorie sofort korrekt markiert wird. */
        var line = Math.round(68 + (nav.height || 62) + 16);
        var bottom = Math.max(0, window.innerHeight - line - 1);
        var vis = {};
        spy = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { vis[en.target.id] = en.isIntersecting; });
          for (var i = 0; i < targets.length; i++) {
            if (vis[targets[i].id]) { setActive('#' + targets[i].id); return; }
          }
        }, { rootMargin: '-' + line + 'px 0px -' + bottom + 'px 0px', threshold: 0 });
        targets.forEach(function (t) { spy.observe(t); });
      }
      buildSpy();
      var rebuildT;
      window.addEventListener('resize', function () {
        clearTimeout(rebuildT);
        rebuildT = setTimeout(buildSpy, 200);
      });
    }
  }

  /* ---------- Galerie Filter ---------- */
  var filterWrap = document.querySelector('.gal-filter');
  if (filterWrap) {
    filterWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      filterWrap.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      var cat = btn.getAttribute('data-filter');
      document.querySelectorAll('.masonry figure').forEach(function (fig) {
        var show = cat === 'all' || fig.getAttribute('data-cat') === cat;
        fig.classList.toggle('hide', !show);
      });
    });
  }

  /* ---------- Lightbox ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  if (items.length) {
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<button class="lb-close" aria-label="Schließen"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<button class="lb-prev" aria-label="Zurück"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<button class="lb-next" aria-label="Weiter"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<img alt=""><div class="lightbox__cap"></div>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('.lightbox__cap');
    var idx = 0;
    function show(i) {
      idx = (i + items.length) % items.length;
      var el = items[idx];
      var src = el.getAttribute('data-src') || (el.querySelector('img') && el.querySelector('img').src);
      var cap = el.getAttribute('data-cap') || '';
      lbImg.src = src; lbImg.alt = cap; lbCap.textContent = cap;
    }
    function open(i) { show(i); lb.classList.add('open'); document.body.classList.add('menu-open'); }
    function close() { lb.classList.remove('open'); document.body.classList.remove('menu-open'); lbImg.src = ''; }
    items.forEach(function (el, i) {
      el.addEventListener('click', function () { open(i); });
    });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') show(idx + 1);
      else if (e.key === 'ArrowLeft') show(idx - 1);
    });
    /* Swipe */
    var sx = 0;
    lb.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 45) show(dx < 0 ? idx + 1 : idx - 1);
    }, { passive: true });
  }

  /* ---------- Jahr im Footer ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Öffnungszeiten: heutigen Tag markieren ---------- */
  document.querySelectorAll('.hours-table [data-day]').forEach(function (row) {
    if (parseInt(row.getAttribute('data-day'), 10) === new Date().getDay()) {
      row.classList.add('today');
    }
  });
})();
