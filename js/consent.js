/* =========================================================================
   AurainStuben – Consent-Management (vanilla JS, ohne Abhängigkeiten)
   -------------------------------------------------------------------------
   - Blockiert externe Medien (Google Maps) bis zur ausdrücklichen Einwilligung.
   - Kategorien: „Notwendig" (immer aktiv) und „Externe Medien".
     (Keine Statistik/Marketing – es werden keine solchen Dienste eingesetzt.)
   - Speichert die Entscheidung technisch notwendig im localStorage inkl. Version.
   - Jederzeit über den Footer-Link „Cookie-Einstellungen" änder-/widerrufbar.
   ========================================================================= */
(function () {
  'use strict';
  var KEY = 'aurain_consent';
  var VERSION = 2;          // bei wesentlichen Änderungen erhöhen -> erneute Abfrage
  var focusReturn = null;

  function read() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (!s || s.v !== VERSION) return null;
      return s;
    } catch (e) { return null; }
  }
  function write(state) {
    state.v = VERSION; state.necessary = true; state.ts = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    document.dispatchEvent(new CustomEvent('aurain:consent', { detail: state }));
    applyEmbeds();
  }
  function has(cat) {
    var s = read();
    return !!(s && s[cat]);
  }

  /* ---------- Overlay-DOM ---------- */
  var overlay, dialog, viewMain, viewSettings, extToggle;

  function build() {
    overlay = document.createElement('div');
    overlay.className = 'cc-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'ccTitle');
    overlay.setAttribute('aria-describedby', 'ccDesc');

    overlay.innerHTML =
      '<div class="cc-dialog">' +
        '<img class="cc-logo" src="images/logo/logo-aurainstuben-dark.png" alt="AurainStuben">' +
        // --- Hauptansicht ---
        '<div data-view="main">' +
          '<h2 id="ccTitle">Datenschutz &amp; Cookies</h2>' +
          '<p id="ccDesc">Wir verwenden nur technisch notwendige Speicherung, damit diese Website funktioniert. ' +
          'Optional können Sie <strong>externe Medien</strong> (z. B. eine interaktive Google-Maps-Karte) zulassen – ' +
          'dabei werden Daten an Google übertragen. Ohne Ihre Einwilligung werden solche Inhalte nicht geladen. ' +
          'Mehr dazu in unserer <a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
          '<div class="cc-actions">' +
            '<button type="button" class="cc-btn cc-btn--secondary" data-cc="necessary">Nur notwendige</button>' +
            '<button type="button" class="cc-btn" data-cc="all">Alle akzeptieren</button>' +
            '<button type="button" class="cc-btn--link cc-btn cc-btn--full" data-cc="settings">Einstellungen</button>' +
          '</div>' +
          '<div class="cc-legal"><a href="datenschutz.html">Datenschutz</a><a href="impressum.html">Impressum</a></div>' +
        '</div>' +
        // --- Einstellungen ---
        '<div data-view="settings" class="cc-hidden">' +
          '<h2>Datenschutz-Einstellungen</h2>' +
          '<p>Entscheiden Sie selbst, welche optionalen Inhalte geladen werden dürfen.</p>' +
          '<div class="cc-cats">' +
            '<div class="cc-cat">' +
              '<div class="cc-cat__row"><h3>Notwendig</h3>' +
                '<span class="cc-switch"><input type="checkbox" checked disabled aria-label="Notwendig (immer aktiv)"><span class="track"></span><span class="thumb"></span></span>' +
              '</div>' +
              '<p>Technisch erforderlich (z. B. Speicherung Ihrer Cookie-Auswahl). Immer aktiv.</p>' +
            '</div>' +
            '<div class="cc-cat">' +
              '<div class="cc-cat__row"><h3>Externe Medien</h3>' +
                '<span class="cc-switch"><input type="checkbox" id="ccExt" aria-label="Externe Medien erlauben"><span class="track"></span><span class="thumb"></span></span>' +
              '</div>' +
              '<p>Interaktive Google-Maps-Karte. Beim Laden werden Daten an Google übertragen.</p>' +
            '</div>' +
          '</div>' +
          '<div class="cc-actions">' +
            '<button type="button" class="cc-btn cc-btn--secondary" data-cc="back">Zurück</button>' +
            '<button type="button" class="cc-btn" data-cc="save">Auswahl speichern</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlay);
    dialog = overlay.querySelector('.cc-dialog');
    viewMain = overlay.querySelector('[data-view="main"]');
    viewSettings = overlay.querySelector('[data-view="settings"]');
    extToggle = overlay.querySelector('#ccExt');

    overlay.addEventListener('click', function (e) {
      var a = e.target.closest('[data-cc]');
      if (!a) return;
      var act = a.getAttribute('data-cc');
      if (act === 'all') { write({ external_media: true }); close(); }
      else if (act === 'necessary') { write({ external_media: false }); close(); }
      else if (act === 'settings') { showSettings(true); }
      else if (act === 'back') { showSettings(false); }
      else if (act === 'save') { write({ external_media: !!extToggle.checked }); close(); }
    });

    // Fokus-Falle
    overlay.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') trap(e);
      else if (e.key === 'Escape') {
        // Erstabfrage: kein Schließen ohne Entscheidung. Nachträgliches Öffnen: schließen erlaubt.
        if (read()) { close(); }
      }
    });
  }

  function showSettings(on) {
    viewMain.classList.toggle('cc-hidden', on);
    viewSettings.classList.toggle('cc-hidden', !on);
    if (on) {
      var s = read();
      extToggle.checked = !!(s && s.external_media);
      var f = viewSettings.querySelector('input:not([disabled]), button');
      if (f) f.focus();
    } else {
      var b = viewMain.querySelector('button');
      if (b) b.focus();
    }
  }

  function focusables() {
    return overlay.querySelectorAll('button:not(.cc-hidden button), a[href], input:not([disabled])');
  }
  function trap(e) {
    var visible = Array.prototype.filter.call(focusables(), function (el) {
      return el.offsetParent !== null;
    });
    if (!visible.length) return;
    var first = visible[0], last = visible[visible.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function open() {
    if (!overlay) build();
    focusReturn = document.activeElement;
    showSettings(false);
    overlay.classList.add('open');
    document.body.classList.add('menu-open');
    var b = viewMain.querySelector('button');
    if (b) setTimeout(function () { b.focus(); }, 60);
  }
  function openSettings() {
    if (!overlay) build();
    focusReturn = document.activeElement;
    overlay.classList.add('open');
    document.body.classList.add('menu-open');
    showSettings(true);
  }
  function close() {
    overlay.classList.remove('open');
    document.body.classList.remove('menu-open');
    if (focusReturn && focusReturn.focus) focusReturn.focus();
  }

  /* ---------- Externe Medien anwenden (Zwei-Klick-Einbettungen) ---------- */
  function loadMap(box) {
    if (box.dataset.loaded === '1') return;
    var src = box.getAttribute('data-src');
    if (!src) return;
    var frame = document.createElement('iframe');
    frame.className = 'embed-frame';
    frame.setAttribute('title', 'Karte: AurainStuben, Hans-Stangenberger-Straße 9, Bietigheim-Bissingen');
    frame.setAttribute('loading', 'lazy');
    frame.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
    frame.style.height = '380px';
    frame.src = src;
    box.innerHTML = '';
    box.classList.add('is-loaded');
    box.appendChild(frame);
    box.dataset.loaded = '1';
  }
  function applyEmbeds() {
    document.querySelectorAll('[data-embed="map"]').forEach(function (box) {
      if (box.dataset.loaded === '1') return;
      var btn = box.querySelector('[data-embed-load]');
      var hint = box.querySelector('[data-embed-status]');
      if (has('external_media')) {
        // Einwilligung liegt vor: Karte kann per Klick geladen werden (kein Auto-Load).
        if (hint) hint.textContent = 'Externe Medien sind erlaubt. Klicken Sie, um die Karte zu laden.';
        if (btn) btn.textContent = 'Karte anzeigen';
      }
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-embed-load]');
    if (!b) return;
    var box = b.closest('[data-embed="map"]');
    if (!box) return;
    if (!has('external_media')) { write({ external_media: true }); }  // Einwilligung erteilen
    loadMap(box);
  });

  document.addEventListener('DOMContentLoaded', function () {
    // Footer-Trigger
    document.querySelectorAll('[data-consent-open]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); openSettings(); });
    });
    // Erstabfrage nur, wenn noch keine gültige Entscheidung vorliegt
    if (!read()) { open(); }
    applyEmbeds();
  });

  // Öffentliche API
  window.AurainConsent = { open: openSettings, has: has, VERSION: VERSION };
})();
