/* =========================================================================
   AurainStuben – Zentrale Speisekarten-Datenbank
   -------------------------------------------------------------------------
   EINZIGE QUELLE DER WAHRHEIT für die Speisekarte.
   Nach Änderungen die Seite neu generieren:  node build/build-menu.js
   -------------------------------------------------------------------------
   Feld-Legende (interne Felder werden NICHT im Frontend angezeigt):
     name        Anzeigename (italienisch bzw. Originalname)
     de          optionale deutsche Zusatzbezeichnung
     desc        Beschreibung
     price        Preis als String, z. B. "12,90 €"  (bei Varianten weglassen)
     variants    [{ size, price }]  – für Getränke mit mehreren Größen
     veg         true = vegetarisch (nur wenn Zutaten dies eindeutig belegen)
     vegan       true = vegan (nur wenn offiziell bestätigt) – hier bewusst nirgends true
     allergens   Array von Kennungen – NUR wenn offiziell belegt (hier leer, s. Hinweis)
     source      interne Quellenangabe (nicht sichtbar)
     verified    intern: true = eindeutig belegt, false = vor Livegang prüfen (nicht sichtbar)
     flag        interne Notiz zu unsicheren Angaben (nicht sichtbar)
   ========================================================================= */

const AURAIN_MENU = {
  // Preisstand laut Kundenangaben (Google-Unternehmensprofil, Screenshots Runde 2).
  priceNote: "Alle Preise verstehen sich in Euro inklusive der gesetzlichen Mehrwertsteuer. " +
             "Änderungen, Irrtümer und saisonale Abweichungen vorbehalten. " +
             "Maßgeblich ist die aktuelle Speisekarte im Restaurant.",
  allergenNote: "Informationen zu Allergenen und Zusatzstoffen erhalten Sie bei unserem " +
                "Servicepersonal. Bitte sprechen Sie uns bei Unverträglichkeiten oder Allergien " +
                "vor Ihrer Bestellung an.",
  source: "Kundenangaben / Google-Unternehmensprofil, Screenshots (Überarbeitung Runde 2, 2026)",

  categories: [
    /* ---------------- ANTIPASTI ---------------- */
    {
      id: "antipasti", title: "Antipasti", subtitle: "Vorspeisen",
      note: "Der italienische Auftakt – klein, fein und zum Teilen.",
      items: [
        { name: "Bruschetta", price: "6,90 €", veg: true,
          desc: "Geröstete Brotscheiben mit Tomatenwürfeln, Olivenöl, Knoblauch, Basilikum und Oregano.",
          source: "Kundenscreenshot Antipasti", verified: true },
        { name: "Antipasto Italiano", price: "15,90 €",
          desc: "Verschiedene Aufschnittsorten nach Art des Hauses.",
          source: "Kundenscreenshot Antipasti", verified: true },
        { name: "Carpaccio di Manzo con Rucola", price: "16,50 €",
          desc: "Hauchdünn geschnittenes Rindfleisch mit Rucolasalat und gehobeltem Parmesankäse.",
          source: "Kundenscreenshot Antipasti", verified: true },
        { name: "Vitello Tonnato alla Piemontese", price: "16,90 €",
          desc: "Hauchdünn geschnittenes Kalbfleisch in feiner Thunfischsoße mit Kapern.",
          source: "Kundenscreenshot Antipasti", verified: true },
        { name: "Caprese", price: "11,90 €", veg: true,
          desc: "Mozzarella und Tomaten mit Olivenöl und Basilikum.",
          source: "Kundenscreenshot Antipasti", verified: true }
      ]
    },

    /* ---------------- FISCHGERICHTE ---------------- */
    {
      id: "pesce", title: "Specialità di Pesce", subtitle: "Fischgerichte",
      note: "Fisch und Meeresfrüchte – frisch zubereitet.",
      items: [
        { name: "Pesce Spada alla Griglia", price: "29,80 €",
          desc: "Schwertfischsteak in Weißwein mit Oliven und Tomaten, dazu Spaghetti.",
          source: "Kundenscreenshot Pesce", verified: false,
          flag: "Bezeichnung, Beschreibung und Preis laut Kunde nicht ganz eindeutig – vor Livegang prüfen." },
        { name: "Filetti di Orata alla Griglia", price: "23,90 €",
          desc: "Doradenfilets vom Grill mit Salat.",
          source: "Kundenscreenshot Pesce", verified: true },
        { name: "Grigliata Mista di Pesce", price: "34,90 €",
          desc: "Verschiedene Fischsorten vom Grill mit Salat.",
          source: "Kundenscreenshot Pesce", verified: true },
        { name: "Cozze della Mamma", price: "18,90 €",
          desc: "Miesmuscheln nach Art der Mamma mit Tomaten, Weißwein, Knoblauch – leicht scharf.",
          source: "Kundenscreenshot Pesce", verified: true },
        { name: "Seppioline alla Griglia", price: "23,90 €",
          desc: "Kleine Tintenfische vom Grill mit Salat.",
          source: "Kundenscreenshot Pesce", verified: true }
      ]
    },

    /* ---------------- PASTA ---------------- */
    {
      id: "pasta", title: "Le Paste", subtitle: "Nudelgerichte",
      note: "Italienische Nudelklassiker.",
      items: [
        { name: "Spaghetti Verdi", price: "14,90 €",
          desc: "Grüne Spaghetti mit Hackfleisch, Käse, Schinken und frischen Champignons.",
          source: "Kundenscreenshot Le Paste", verified: true },
        { name: "Spaghetti con Vongole", price: "17,90 €",
          desc: "Mit Venusmuscheln, Weißwein, Olivenöl und Knoblauch.",
          source: "Kundenscreenshot Le Paste", verified: true },
        { name: "Spaghetti ai Frutti di Mare", price: "18,50 €",
          desc: "Mit Meeresfrüchten, Weißwein und Knoblauch.",
          source: "Kundenscreenshot Le Paste", verified: true },
        { name: "Tagliatelle ai Funghi Porcini", price: "16,90 €",
          desc: "Mit Steinpilzen in feiner Cognac-Rahmsoße.",
          source: "Kundenscreenshot Le Paste", verified: true },
        { name: "Tagliatelle al Pesto e Gorgonzola", price: "16,50 €", veg: true,
          desc: "Mit Gorgonzolakäse und feiner Basilikum-Sahnesoße.",
          source: "Kundenscreenshot Le Paste", verified: true },
        { name: "Tagliatelle Crudaiola", price: "15,90 €", veg: true,
          desc: "Mit Kirschtomaten, Rucola, Knoblauch und Parmesan.",
          source: "Kundenscreenshot Le Paste", verified: true },
        { name: "Tortellini alla Panna e Prosciutto", price: "13,50 €",
          desc: "In Schinken-Sahnesoße.",
          source: "Kundenscreenshot Le Paste", verified: true },
        { name: "Tagliatelle al Salmone", price: "15,90 €",
          desc: "Mit Lachs, in Weißwein gedämpft, in Tomaten-Sahnesoße.",
          source: "Kundenscreenshot Le Paste", verified: true },
        { name: "Rigatoni con Verdure", price: "13,90 €", veg: true,
          desc: "Mit frischem Gemüse in eigener Soße.",
          source: "Kundenscreenshot Le Paste", verified: true }
      ]
    },

    /* ---------------- PIZZA ---------------- */
    {
      id: "pizza", title: "Pizza", subtitle: "aus dem Ofen",
      note: "Frisch belegt. Preise gelten für die Standardgröße.",
      items: [
        { name: "Pizzabrot", price: "5,90 €", veg: true,
          desc: "Ofenfrisches Pizzabrot.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Margherita", price: "9,50 €", veg: true,
          desc: "Mit Tomaten und Käse.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Funghi", price: "10,50 €", veg: true,
          desc: "Mit Käse und frischen Champignons.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Salami", price: "10,80 €",
          desc: "Mit Salami.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Prosciutto", price: "10,80 €",
          desc: "Mit Hinterschinken.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Tonno e Cipolla", price: "12,90 €",
          desc: "Mit Thunfisch und Zwiebeln.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Contadina", price: "11,90 €",
          desc: "Mit Kapern, Sardellen und Oliven.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Pazza", price: "11,20 €", veg: true,
          desc: "Mit frischer Paprika und Champignons.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Marinara", price: "13,90 €",
          desc: "Mit Meeresfrüchten.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Quattro Stagioni", price: "12,90 €",
          desc: "Mit Hinterschinken, Salami, frischen Champignons und Paprika.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Capricciosa", price: "12,90 €",
          desc: "Mit Hinterschinken, Paprika und Oliven.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Calzone", price: "12,90 €",
          desc: "Gefüllte Pizzatasche.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Tropea", price: "14,90 €",
          desc: "Mit Hinterschinken, Salami, Paprika, Artischocken, Ei, frischen Champignons und roten Zwiebeln.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Classica", price: "11,50 €",
          desc: "Mit frischen Champignons und Hinterschinken.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Milano", price: "12,50 €",
          desc: "Mit Hinterschinken, Salami und frischen Champignons.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Rustica", price: "14,50 €",
          desc: "Mit Parmaschinken, Parmesankäse und Rucola.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Hawaii", price: "11,90 €",
          desc: "Mit Hinterschinken und Ananas.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Chefin", price: "11,50 €",
          desc: "Mit Salami und Hinterschinken.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Regina", price: "12,90 €",
          desc: "Mit Salami, frischen Champignons und Artischocken.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Popeye", price: "13,50 €", veg: true,
          desc: "Mit Gorgonzolakäse und Spinat.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Pizza Italia", price: "12,90 €",
          desc: "Scharf, mit Artischocken, Oliven und Sardellen.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Porcini", price: "13,50 €", veg: true,
          desc: "Mit Steinpilzen und Rucola.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Vegetariana", price: "11,90 €", veg: true,
          desc: "Mit Zucchini, Auberginen, frischer Paprika und frischen Champignons.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Quattro Formaggi", price: "13,50 €", veg: true,
          desc: "Mit vier Käsesorten.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Nico", price: "13,50 €",
          desc: "Mit scharfer Salami, Oliven und Sardellen.",
          source: "Kundenscreenshot Pizza", verified: true },
        { name: "Caprese", price: "12,90 €", veg: true,
          desc: "Mit frischen Tomatenscheiben, Mozzarella und Basilikum.",
          source: "Kundenscreenshot Pizza", verified: true }
      ]
    },

    /* ---------------- DOLCI ---------------- */
    {
      id: "dolci", title: "Dolci", subtitle: "Desserts",
      note: "Süßer Abschluss.",
      items: [
        { name: "Tartufo Scuro", price: "6,90 €", veg: true,
          desc: "Halbgefrorenes aus Zabaglione, mit Schokoladencreme überzogen, mit Kakao und gehackten Haselnüssen.",
          source: "Kundenscreenshot Dolci", verified: true },
        { name: "Panna Cotta", price: "7,90 €", veg: true,
          desc: "Gekochte Sahne mit Vanille und Gelatine, dazu Waldfruchtsoße.",
          source: "Kundenscreenshot Dolci", verified: true },
        { name: "Tiramisù", price: "7,50 €", veg: true,
          desc: "Aus Mascarpone und in Kaffee getränktem Löffelbiskuit.",
          source: "Kundenscreenshot Dolci", verified: true },
        { name: "Soufflé Cioccolato", price: "7,90 €", veg: true,
          desc: "Warmes Schokoladenküchlein mit flüssigem Schokoladenkern und feiner Vanillesoße.",
          source: "Kundenscreenshot Dolci", verified: true },
        { name: "Warmer Apfelstrudel", price: "7,90 €", veg: true,
          desc: "Mit einer Füllung aus Äpfeln und Rosinen im Blätterteig, dazu Vanillesoße.",
          source: "Kundenscreenshot Dolci", verified: true }
      ]
    },

    /* ---------------- FLASCHENBIERE ---------------- */
    {
      id: "flaschenbiere", title: "Flaschenbiere", subtitle: "",
      note: "",
      items: [
        { name: "Kristallweizen", variants: [{ size: "0,5 l", price: "5,20 €" }],
          source: "Kundenscreenshot Flaschenbiere", verified: true,
          flag: "Genaue Produkt-/Markenbezeichnung vor Livegang bestätigen." },
        { name: "Hefeweizen alkoholfrei", variants: [{ size: "0,5 l", price: "5,20 €" }],
          source: "Kundenscreenshot Flaschenbiere", verified: true,
          flag: "Genaue Produkt-/Markenbezeichnung vor Livegang bestätigen." },
        { name: "Dunkles Weizenbier", variants: [{ size: "0,5 l", price: "5,20 €" }],
          source: "Kundenscreenshot Flaschenbiere", verified: true,
          flag: "Genaue Produkt-/Markenbezeichnung vor Livegang bestätigen." },
        { name: "Bier alkoholfrei", variants: [{ size: "0,33 l", price: "4,10 €" }],
          source: "Kundenscreenshot Flaschenbiere", verified: true,
          flag: "Genaue Produkt-/Markenbezeichnung vor Livegang bestätigen." }
      ]
    },

    /* ---------------- BIER VOM FASS ---------------- */
    {
      id: "fassbier", title: "Bier vom Fass", subtitle: "",
      note: "",
      items: [
        { name: "Pils", variants: [{ size: "0,2 l", price: "3,90 €" }, { size: "0,4 l", price: "4,90 €" }],
          source: "Kundenscreenshot Fassbier", verified: true },
        { name: "Hefeweizen", variants: [{ size: "0,5 l", price: "5,50 €" }],
          source: "Kundenscreenshot Fassbier", verified: true },
        { name: "Export", variants: [{ size: "0,3 l", price: "3,70 €" }, { size: "0,5 l", price: "4,90 €" }],
          source: "Kundenscreenshot Fassbier", verified: true },
        { name: "Radler", variants: [{ size: "0,3 l", price: "3,50 €" }, { size: "0,5 l", price: "4,80 €" }],
          source: "Kundenscreenshot Fassbier", verified: true }
      ]
    },

    /* ---------------- DIGESTIVI ---------------- */
    {
      id: "digestivi", title: "Digestivi", subtitle: "Spirituosen",
      note: "",
      items: [
        { name: "Grappa di Prosecco", variants: [{ size: "2 cl", price: "5,50 €" }],
          source: "Kundenscreenshot Digestivi", verified: true },
        { name: "Averna", variants: [{ size: "2 cl", price: "3,90 €" }],
          source: "Kundenscreenshot Digestivi", verified: true },
        { name: "Ramazzotti", variants: [{ size: "2 cl", price: "3,90 €" }],
          source: "Kundenscreenshot Digestivi", verified: true },
        { name: "Sambuca", variants: [{ size: "2 cl", price: "3,90 €" }],
          source: "Kundenscreenshot Digestivi", verified: true }
      ]
    },

    /* ---------------- WARME GETRÄNKE ---------------- */
    {
      id: "warme-getraenke", title: "Warme Getränke", subtitle: "",
      note: "",
      items: [
        { name: "Espresso", price: "2,90 €", source: "Kundenscreenshot Warme Getränke", verified: true },
        { name: "Espresso Doppio", price: "5,50 €", source: "Kundenscreenshot Warme Getränke", verified: true },
        { name: "Tasse Kaffee", price: "3,90 €", source: "Kundenscreenshot Warme Getränke", verified: true },
        { name: "Cappuccino", price: "4,20 €", source: "Kundenscreenshot Warme Getränke", verified: true },
        { name: "Latte Macchiato", price: "5,20 €", source: "Kundenscreenshot Warme Getränke", verified: true }
      ]
    },

    /* ---------------- WEITERE GETRÄNKE (Hinweis) ---------------- */
    {
      id: "getraenke-weitere", title: "Weitere Getränke", subtitle: "",
      noteOnly: true,
      note: "Eine weitere Getränkeauswahl – darunter alkoholfreie Getränke, Wein und Prosecco – " +
            "erhalten Sie direkt im Restaurant."
    }
  ]
};

/* Export für den Build-Prozess (Node) – im Browser wird die Seite bereits fertig gerendert ausgeliefert. */
if (typeof module !== "undefined" && module.exports) { module.exports = AURAIN_MENU; }
