/* =========================================================================
   build-menu.js
   Rendert die Speisekarte aus  data/menu-data.js  in  speisekarte.html
   (zwischen den Markern) – so bleibt der Inhalt statisch, ohne JS lesbar
   und SEO-tauglich, während die Daten zentral gepflegt werden.

   Ausführen:  node build/build-menu.js
   ========================================================================= */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const MENU = require(path.join(ROOT, "data", "menu-data.js"));
const PAGE = path.join(ROOT, "speisekarte.html");

const esc = (s) => String(s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function tags(item) {
  let t = "";
  if (item.veg) t += ' <span class="tag tag--veg">vegetarisch</span>';
  if (item.vegan) t += ' <span class="tag tag--vegan">vegan</span>';
  return t;
}

function priceCell(item) {
  if (item.variants && item.variants.length) {
    const vs = item.variants.map(v =>
      `<span class="var"><span class="var__sz">${esc(v.size)}</span><span class="var__pr">${esc(v.price)}</span></span>`
    ).join("");
    return `<div class="menu-item__price menu-item__price--variants">${vs}</div>`;
  }
  if (item.price) {
    return `<div class="menu-item__price">${esc(item.price)}</div>`;
  }
  return `<div class="menu-item__price menu-item__price--ask">Preis im Restaurant</div>`;
}

function renderItem(item) {
  const de = item.de ? ` <span class="menu-item__de">${esc(item.de)}</span>` : "";
  const desc = item.desc ? `<p class="menu-item__desc">${esc(item.desc)}</p>` : "";
  return `        <div class="menu-item">
          <div class="menu-item__main">
            <span class="menu-item__name">${esc(item.name)}${de}${tags(item)}</span>
            ${desc}
          </div>
          ${priceCell(item)}
        </div>`;
}

function renderCategory(cat) {
  const sub = cat.subtitle ? `<span class="it">${esc(cat.subtitle)}</span>` : "";
  const head = `      <div class="menu-cat__head"><h2 id="${cat.id}-h">${esc(cat.title)}</h2>${sub}</div>`;
  if (cat.noteOnly) {
    return `    <section class="menu-cat menu-cat--note" id="${cat.id}" aria-labelledby="${cat.id}-h">
${head}
      <div class="menu-note-box">${esc(cat.note)}</div>
    </section>`;
  }
  const note = cat.note ? `      <p class="menu-cat__note">${esc(cat.note)}</p>` : "";
  const items = cat.items.map(renderItem).join("\n");
  return `    <section class="menu-cat" id="${cat.id}" aria-labelledby="${cat.id}-h">
${head}
${note}
      <div class="menu-list">
${items}
      </div>
    </section>`;
}

/* --- Sticky-Kategorie-Navigation: horizontal scrollbare Tabs (alle Bildschirmgrößen) --- */
function renderNav() {
  return `    <div class="menu-nav__inner">
      <div class="menu-nav__scroller" data-menu-tabs>
        <ul class="menu-nav__tabs">
${MENU.categories.map(c => `          <li><a href="#${c.id}">${esc(c.title)}</a></li>`).join("\n")}
        </ul>
      </div>
    </div>`;
}

/* --- Menü-Body inkl. Abschlusshinweise --- */
function renderMenu() {
  const cats = MENU.categories.map(renderCategory).join("\n\n");
  const notes = `    <div class="menu-note-box menu-note-box--allergen">${esc(MENU.allergenNote)}</div>
    <div class="menu-note-box menu-note-box--price">${esc(MENU.priceNote)}</div>`;
  return cats + "\n\n" + notes;
}

function inject(html, startMark, endMark, content) {
  const s = html.indexOf(startMark);
  const e = html.indexOf(endMark);
  if (s === -1 || e === -1) throw new Error("Marker nicht gefunden: " + startMark + " / " + endMark);
  return html.slice(0, s + startMark.length) + "\n" + content + "\n" +
         html.slice(e);
}

let html = fs.readFileSync(PAGE, "utf8");
html = inject(html, "<!-- MENU_NAV:START -->", "<!-- MENU_NAV:END -->", renderNav());
html = inject(html, "<!-- MENU:START -->", "<!-- MENU:END -->", renderMenu());
fs.writeFileSync(PAGE, html, "utf8");

const count = MENU.categories.reduce((n, c) => n + (c.items ? c.items.length : 0), 0);
console.log(`Speisekarte generiert: ${MENU.categories.length} Kategorien, ${count} Einträge → speisekarte.html`);
