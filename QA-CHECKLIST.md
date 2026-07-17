# QA-Checkliste – AurainStuben (Überarbeitung 2)

Getestet lokal via Headless-Chrome (Puppeteer) + automatisierte Prüfskripte.

## Getestete Seiten
index · speisekarte · ueber-uns · galerie · mittagstisch · kontakt · karriere · impressum · datenschutz (alle 9).

## Getestete Viewports (Breite in px)
320 · 360 · 375 · 390 · 430 · 768 · 820 · 1024 · 1280 · 1440 · 1920.
**Ergebnis:** über alle 9 Seiten × 11 Viewports (99 Kombinationen) **kein horizontaler Overflow** (automatischer `scrollWidth`-Audit bestanden, keine überstehenden Elemente).

## Inhalt / Speisekarte
- [x] Speisekarte vollständig aus zentraler `data/menu-data.js` generiert (10 Kategorien, 67 Einträge).
- [x] Getränke mit Größen-Varianten (Fassbier, Digestivi etc.) korrekt dargestellt.
- [x] Preise mit `€` und Dezimalkomma; rechts, dem Gericht zugeordnet; keine Überlappung bei langen Namen (320 px geprüft).
- [x] `vegetarisch`-Kennzeichnung nur bei eindeutig vegetarischen Gerichten; kein „vegan" ohne Beleg.
- [x] Allgemeiner Allergen-Hinweis + Preis-/Aktualitätshinweis am Kartenende.
- [x] Unsichere Angaben intern als `verified:false` markiert (Pesce Spada, Bier-Bezeichnungen) – siehe README §12.
- [x] Keine erfundene Signatur „Familie Mazzitelli"; keine fest verdrahteten volatilen Bewertungszahlen.

## Navigation
- [x] Alle internen Links lösen auf (automatischer Integritätscheck: 38 lokale Referenzen, 0 Fehler).
- [x] Aktive Seite via `.active` + `aria-current="page"`.
- [x] Mobile-Menü: Öffnen/Schließen, `aria-expanded`, Escape schließt, Fokus-Falle, Schließen nach Linkklick, Hintergrund-Scroll gesperrt.
- [x] Speisekarte: mobiles Dropdown springt zur Kategorie; Tabs ab 640 px; aktive Kategorie wird beim Scrollen markiert.
- [x] Logo verlinkt auf Startseite.

## Kontakt / Links
- [x] `tel:`-Link (07142 51502) und `mailto:` (auraininfo@web.de) funktionieren.
- [x] Google-Maps als normaler Link (Route/öffnen) + optionale Zwei-Klick-Karte.
- [x] Instagram/Facebook-Links; alle externen Links `target="_blank" rel="noopener noreferrer"`.
- [x] Öffnungszeiten-Tabelle hebt automatisch den heutigen Tag hervor.

## Consent-Management
- [x] Banner erscheint beim ersten Besuch (keine gültige Entscheidung gespeichert).
- [x] „Alle akzeptieren", „Nur notwendige", „Einstellungen" – gleichwertig sichtbar, keine Dark Patterns, kein versteckter Ablehnen-Button.
- [x] „Nur notwendige" schließt den Banner und speichert die Entscheidung (localStorage `aurain_consent`, inkl. Version).
- [x] Einstellungen: „Externe Medien" standardmäßig **aus**, nicht vorangekreuzt; „Notwendig" immer aktiv (deaktiviert).
- [x] Widerruf/Änderung jederzeit über Footer-Link „Cookie-Einstellungen".
- [x] Externe Medien (Google Maps) werden **vor** Einwilligung **nicht** geladen (kein Netzwerkaufruf); Zwei-Klick-Laden funktioniert.
- [x] Dialog: `role="dialog"`, `aria-modal="true"`, Überschrift, Fokus-Falle, per Tastatur bedienbar, bei 320 px scrollbar ohne Overflow.
- [x] Website mit „Nur notwendige" vollständig nutzbar.

## Datenschutz-Technik
- [x] Keine externen Font-Aufrufe (fonts.googleapis/gstatic vollständig entfernt – 0 Treffer).
- [x] Keine automatische Google-Maps-Verbindung.
- [x] Keine Analyse-/Tracking-/Social-Skripte.
- [x] EXIF/GPS-Metadaten aus allen 22 Fotos entfernt.
- [x] Datenschutzerklärung beschreibt die tatsächlich eingesetzte Technik (lokale Fonts, Consent/localStorage, Zwei-Klick-Karte).

## Barrierefreiheit
- [x] Skip-Link „Zum Inhalt springen" (Ziel `#inhalt`).
- [x] Landmarks header/nav/main/footer; genau eine H1 pro Seite.
- [x] Sichtbare Fokuszustände (`:focus-visible`); Fokusmanagement bei Menü, Lightbox, Consent.
- [x] Galerie-Filter als Toggle-Buttons mit `aria-pressed`; Lightbox per Escape/Pfeile/Swipe.
- [x] `prefers-reduced-motion` respektiert; Inhalte auch ohne JS sichtbar (Reveal nur bei aktivem JS).

## Darstellung / Technik
- [x] Kein horizontaler Scroll (s. o.), keine überlappenden Preise, keine abgeschnittenen Inhalte.
- [x] `width/height` an allen 44 Inhaltsbildern (gegen Layout-Shift).
- [x] Keine Konsolenfehler; keine fehlenden Assets/404 (Integritätscheck bestanden).
- [x] Lokale Schriften; Lazy Loading; keine Render-blockierenden Fremd-Skripte.

## UX-Runde 3 (Hero-Button & Sticky-Kategorien)
Getestet bei 320 · 375 · 390 · 430 · 768 · 1024 · 1440 px.

**Hero-Button „Speisekarte ansehen"**
- [x] Separate Scroll-Anzeige („ENTDECKEN" + Maus-Icon) unter den Buttons vollständig entfernt (keine Restverweise in HTML/CSS/JS).
- [x] „Entdecken"-Geste in den bestehenden Button integriert: feiner Pfeil rechts, gleitet alle 4,2 s dezent nach unten und kehrt von oben zurück; bei Hover etwas lebendiger (2,4 s).
- [x] Beide Hero-Buttons weiterhin exakt gleich hoch (55 px) – kein Layout-Eingriff, kein zusätzlicher Button.
- [x] Reine CSS-Animation → Button funktioniert vollständig ohne JavaScript; `prefers-reduced-motion` schaltet die Animation ab.

**Sticky-Kategorienavigation (Speisekarte)**
- [x] `position: sticky`, bleibt beim Scrollen dauerhaft sichtbar.
- [x] Sitzt exakt unter dem Header: Nav-Oberkante 68 px = Header-Unterkante; **kein Überdecken** (z-index 40 < Header 100).
- [x] Höhe **62 px** (Vorgabe 55–65 px), identisch auf Mobil und Desktop.
- [x] Kein Springen/Flackern/Layoutverschiebung (sticky statt fixed, keine Scroll-Events fürs Layout).
- [x] Aktive Kategorie via IntersectionObserver (1px-Erkennungslinie direkt unter der Leiste) – exakt eine aktive Kategorie, weiche Transition.
- [x] Durchscrollen erzeugt korrekte Reihenfolge: Antipasti → Specialità di Pesce → Le Paste → Pizza → Dolci → Bier vom Fass → Digestivi → Warme Getränke → Weitere Getränke.
- [x] Klick auf jede der 7 geprüften Kategorien: weiches Scrollen, Überschrift **nie** unter der Leiste verborgen (`scroll-margin-top: 140px`), bei 375/768/1440 px verifiziert.
- [x] Mobil: nur die Leiste scrollt horizontal (Seite nicht); aktive Kategorie wird automatisch in die Leiste zentriert.
- [x] Verlauf-Hinweise links/rechts signalisieren weitere Kategorien; blenden sich an Anfang/Ende automatisch aus (`.at-start` / `.at-end`).
- [x] Design unverändert: gleiche Farben, Typografie, Abstände und Hover-Optik wie bisher.
- [x] Kein horizontaler Seiten-Overflow bei allen geprüften Breiten.

## Offene Punkte (siehe README §12)
- [ ] Impressums-Pflichtangaben (Inhaber:in, Rechtsform, ggf. USt-IdNr.) – vom Kunden.
- [ ] Datenschutz: Hosting-Anbieter, Speicherdauern – vom Kunden.
- [ ] Echte Domain in canonical/OG/JSON-LD/robots/sitemap.
- [ ] „Pesce Spada" Name/Preis + exakte Bier-Bezeichnungen bestätigen.
- [ ] Fotos durch eigene Restaurantbilder ersetzen (Bildrechte).
- [ ] Bewertungszahlen/aktuelle Rezensionen vor Live prüfen.
