# AurainStuben – Familie Mazzitelli · Demo-Website

Handcodierte, statische Premium-Website (HTML/CSS/JS, **kein** Baukasten, **kein** Build-Zwang für die Anzeige)
für das italienische Restaurant & Pizzeria **AurainStuben – Familie Mazzitelli**, Bietigheim-Bissingen.

> **Präsentations-Demo.** Voll funktionsfähig, verwendet aber lizenzierte **Platzhalter-Fotos** und einige
> **noch zu bestätigende Angaben** (siehe §12). Vor einem echten Livegang sind die markierten Punkte zu klären.

## Was in Überarbeitung 2 neu ist (Kurzfassung)
- **Vollständige Speisekarte** aus zentraler Datenbank (`data/menu-data.js`): 10 Kategorien, 67 Einträge inkl. **Getränken** (Antipasti, Fisch, Pasta, Pizza, Dolci, Flaschenbiere, Fassbier, Digestivi, Warme Getränke) mit Preisen und Größen-Varianten.
- **Google Fonts entfernt** → Schriften **lokal selbst gehostet** (kein CDN-Request).
- **Funktionierendes Consent-Management** (`js/consent.js`): blockiert externe Medien bis zur Einwilligung; Google-Maps-Karte als **Zwei-Klick-Lösung**; jederzeit über Footer widerrufbar.
- **DSGVO/TDDDG-Härtung**: keine automatischen Drittanbieter-Requests, EXIF/GPS aus allen Fotos entfernt, `width/height` an allen Bildern, `rel="noopener noreferrer"` an externen Links.
- **Barrierefreiheit**: Skip-Link, Fokus-Fallen (Menü, Consent), `aria-current`, `aria-pressed`, sichtbare Fokuszustände.
- **SEO**: `robots.txt`, `sitemap.xml`, `aria`/Landmarks, strukturierte Daten (ohne erfundene Bewertung).
- **Inhaltskorrekturen**: keine erfundene Signatur mehr, keine fest verdrahteten volatilen Bewertungszahlen.

---

## 1. Schnellstart

Reines HTML/CSS/JS – die fertigen Seiten funktionieren ohne Build.

- **Vorschau:** kleinen lokalen Server starten (wegen sauberer Pfade), z. B.
  `npx serve` oder `python -m http.server 8000`, dann die Startseite öffnen.
- Alle Schriften sind lokal – die Seite funktioniert auch **offline** vollständig.

## 2. Projektstruktur

```
index.html, speisekarte.html, ueber-uns.html, galerie.html,
mittagstisch.html, kontakt.html, karriere.html, impressum.html, datenschutz.html
robots.txt, sitemap.xml, favicon.ico, favicon-16/32.png, apple-touch-icon.png
css/    styles.css · fonts.css (lokale @font-face) · consent.css
js/     main.js · consent.js
fonts/  9 woff2-Dateien (Cormorant Garamond, Inter – Latin-Subset)
data/   menu-data.js        ← ZENTRALE Speisekarten-Datenbank (Quelle der Wahrheit)
build/  build-menu.js       ← generiert die Speisekarte aus menu-data.js
        image-dimensions.json (automatisch erzeugt)
images/ hero, food, interior, exterior, about, gallery, logo, og
docs/   bildquellen.md
README.md, QA-CHECKLIST.md
```

## 3. Seiten
Startseite · Speisekarte · Über uns · Galerie · Mittagstisch · Kontakt & Reservierung · Karriere · Impressum · Datenschutz.
Hauptnavigation: Startseite · Speisekarte · Über uns · Galerie · Kontakt + CTA „Tisch reservieren".

## 4. Zentrale Datenquellen

### Speisekarte — `data/menu-data.js`
**Einzige Quelle der Wahrheit** für die Karte. Felder u. a.: `category, name, de, desc, price, variants[{size,price}], veg, allergens, source, verified, flag`.
Die internen Felder `source`, `verified`, `flag` erscheinen **nicht** im Frontend.

**Ändern & neu generieren:**
1. `data/menu-data.js` bearbeiten (Preis/Beschreibung/Kategorie).
2. Im Projektordner ausführen: **`node build/build-menu.js`**
   → schreibt Kategorie-Navigation und Karte statisch in `speisekarte.html` (bleibt SEO-tauglich & ohne JS lesbar).

### Kontakt & Öffnungszeiten (zentrale Werte)
Diese Werte sind bewusst identisch an allen Stellen gepflegt. Bei Änderung anpassen in:
- **Öffnungszeiten:** `kontakt.html` (Tabelle `.hours-table`), Footer jeder Seite, sowie `openingHoursSpecification` in `index.html`.
- **Telefon/E-Mail/Adresse:** per Suchen&Ersetzen: `tel:+49714251502`, `07142 51502`, `auraininfo@web.de`, Adresse.

Aktuelle, verifizierte Werte:
- Name: **Aurainstuben Familie Mazzitelli** · Adresse: **Hans-Stangenberger-Straße 9, 74321 Bietigheim-Bissingen**
- Telefon: **07142 51502** (international **+49 7142 51502**) · E-Mail: **auraininfo@web.de**
- Instagram: `instagram.com/aurainstuben` · Facebook: `facebook.com/AurainStuben`

## 5. Farben & Schriften
- Farben: Anthrazit `#201d1b`, Elfenbein `#f7f1e5`, Bordeaux `#7c2e33`, Gold `#b1874a`, Olivgrün `#4f5a3d`, Italien-Grün `#2f7d4f` (dezent).
- Schriften (lokal, `css/fonts.css`): **Cormorant Garamond** (Überschriften) + **Inter** (Text).
  **Lizenz beider: SIL Open Font License 1.1** (freie Einbindung/Selbst-Hosting erlaubt). Nur benötigte Schnitte, Latin-Subset.

## 6. Bilder
- Logo/Favicon/OG: aus Kundenlogo erzeugt → **eigenes Material**.
- Alle **Foto-Motive: lizenzfreie Platzhalter (Unsplash)** – Details & Quell-URLs: `docs/bildquellen.md`.
- **EXIF/GPS-Metadaten wurden aus allen Fotos entfernt**; `width/height` an allen `<img>`; Lazy Loading außer Hero (Hero: `fetchpriority="high"`).
- ➜ **Vor Livegang durch eigene Restaurantfotos ersetzen** (gleiche Dateinamen = keine Code-Änderung). WebP/AVIF optional möglich (aktuell optimierte JPGs).

## 7. Externe Dienste, Consent & Speicherung
- **Automatisch geladen (ohne Einwilligung): KEINE Drittanbieter.** Keine Analyse, kein Tracking, keine Social-Plugins, keine automatische Karte, keine externen Fonts.
- **Optional (nur nach Einwilligung „Externe Medien"):** interaktive Google-Maps-Karte auf der Kontaktseite (Zwei-Klick).
- **Consent-Kategorien:** `Notwendig` (immer aktiv) · `Externe Medien` (Google Maps). Es werden **keine** Statistik-/Marketing-Kategorien vorgetäuscht, da keine solchen Dienste eingesetzt werden.
- **Gespeicherte Einträge (localStorage, technisch notwendig):** `aurain_consent` = `{ v, necessary, external_media, ts }`. Keine Cookies.

### Consent-Konfiguration ändern (`js/consent.js`)
- `VERSION` erhöhen → bei wesentlichen Änderungen wird erneut gefragt.
- Weitere Kategorien nur ergänzen, **wenn** ein entsprechender Dienst tatsächlich eingesetzt wird (dann Blockier-Logik ergänzen).
- Footer-Link „Cookie-Einstellungen" (`[data-consent-open]`) öffnet die Einstellungen jederzeit erneut.

## 8. DSGVO/TDDDG-Maßnahmen (technisch umgesetzt)
Lokale Fonts · keine Auto-Dritt-Requests · Consent-Gate für externe Medien · Zwei-Klick-Maps · `rel="noopener noreferrer"` · EXIF/GPS entfernt · kein Kontaktformular (keine Formulardaten) · nur technisch notwendige lokale Speicherung.
> Hinweis: Dies ist eine datenschutzfreundliche **technische** Umsetzung, **keine Rechtsberatung**. Vor Livegang rechtlich prüfen lassen.

## 9. Öffnungszeiten (verifiziert, Stand Recherche 2026)
Mo **11:30–14:00 · 17:30–22:30** · **Di Ruhetag** · Mi/Do/Fr wie Mo · Sa **17:30–22:30** · So **11:30–14:00 · 17:00–21:30**.
Quellenlage geklärt: Google + rgio + Online-Tischreservierung bestätigen **Mittwoch geöffnet**. (Nur der nicht beanspruchte Tripadvisor-Eintrag wich ab.)
Kleinere Unschärfe: Mittagsende **13:45 vs. 14:00** – im Code steht **14:00** (Google-Panel). Vor Live bestätigen.

## 10. Anleitungen
- **Speisen/Preise:** `data/menu-data.js` ändern → `node build/build-menu.js`.
- **Mittagstisch:** verweist bewusst auf Instagram/Facebook (kein Pflegeaufwand); festes Angebot ggf. in `mittagstisch.html` (`.lunch-card`).
- **Consent:** siehe §7.
- **Bilder:** gleiche Dateinamen in `images/…` überschreiben.

## 11. Verweise
- `QA-CHECKLIST.md` – getestete Seiten/Viewports/Consent-Funktionen/offene Punkte.
- `docs/bildquellen.md` – dateigenaue Bildquellen & Freigabestatus.

---

## 12. ⚠️ Vor dem Livegang zwingend klären / ergänzen

**Rechtstexte (sichtbar markiert mit gestricheltem Rahmen):**
- Impressum: vollständiger Name Inhaber:in (in Verzeichnissen „Fortunata Mazzitelli" – bestätigen), Rechtsform, ggf. Registereintrag, ggf. USt-IdNr., inhaltlich Verantwortliche/r, Aufsichtsbehörde.
- Datenschutz: **Hosting-Anbieter** (Server-Logfiles/AVV), Speicherdauern, tatsächlich eingesetzte Dienste final prüfen.

**Inhalte:**
- **Domain:** Platzhalter `https://www.aurainstuben.de/` in canonical/OG/JSON-LD/robots/sitemap durch echte Domain ersetzen.
- **Pizza-/Fisch-Angaben:** „Pesce Spada alla Griglia" (Name/Preis laut Kunde unsicher, intern `verified:false`) sowie exakte Bier-/Marken­bezeichnungen bestätigen.
- **Bewertungen:** aktuell qualitativ dargestellt und auf die Live-Profile verlinkt (keine fest verdrahteten Zahlen) – Rezensions-Zitate stammen wörtlich aus Tripadvisor; vor Live ggf. aktualisieren.
- **Fotos:** durch eigene Restaurantbilder ersetzen (Bildrechte), siehe `docs/bildquellen.md`.
- **Allergene/Zusatzstoffe:** liegen nicht belegt vor → bewusst nicht pro Gericht angegeben; allgemeiner Hinweis steht auf der Karte. Bei Bedarf offizielle Kennzeichnung ergänzen.

*Erstellt als interne Kundendemo (Überarbeitung 2). Keine rechtlich geprüfte Fassung.*
