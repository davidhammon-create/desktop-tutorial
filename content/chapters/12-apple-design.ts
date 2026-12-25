import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "apple-design",
  title: "Apple-Design",
  subtitle: "HIG: Typo, Abstand, Materialien, Widgets, Layout – so fühlt sich Software „nach Apple“ an",
  section: "design",
  order: 12,
  minutes: 18,
  tags: ["apple", "hig", "sf pro", "widget", "spacing", "layout", "dark mode"],
  summary:
    "Human Interface Guidelines: große Titel, klare Hierarchie, gruppierte Listen, durchscheinende Leisten, Widgets als kleine Apps, Hell/Dunkel ohne andere Bedeutung.",
  blocks: [
    { type: "p", text: "Apple-Design ist keine Skin mit abgerundeten Ecken. Es ist ein Versprechen: Du weißt, wo du bist, was klickbar ist, und nichts hüpft ohne Grund. Dieser Leitfaden selbst folgt denselben Regeln – deshalb sieht er aus wie ein iOS-Einstellungsbild plus Lesemodus." },
    { type: "figure", name: "apple-layout", caption: "Links: Widget-Raster auf dem Home Screen. Rechts: Large Title und gruppierte Inhalte." },
    { type: "h2", id: "typo", text: "Typografie: SF-Logik, auch ohne SF-Lizenz im Web" },
    { type: "p", text: "San Francisco (SF Pro Text / Display) ist Apples Systemschrift. Im Web nutzt du -apple-system / BlinkMacSystemFont, damit echte Apple-Geräte SF laden, und eine nahe Sans als Fallback. Die Skala ist wichtiger als die Datei:" },
    {
      type: "table",
      headers: ["Stufe", "Größe (ca.)", "Wofür"],
      rows: [
        ["Large Title", "34", "Seitenanfang, ein Thema"],
        ["Title 1–3", "28 / 22 / 20", "Abschnitte"],
        ["Headline", "17 semibold", "Zeile in Listen"],
        ["Body", "17 regular", "Lesetext, Zeilenhöhe ~1.47"],
        ["Footnote / Caption", "13 / 12", "Meta, Zeit, Hinweise"],
      ],
    },
    { type: "p", text: "Tracking (Zeichenabstand) wird bei großen Titeln enger (negativ). Zahlen in Tabellen: etwas lockerer, oft eine Tabular-Variante, damit sich Spalten nicht verschieben." },
    { type: "h2", id: "abstand", text: "Abstand und Gitter" },
    { type: "ul", items: [
      "8-Punkte-Denken: 8, 16, 20, 24. Keine 13-Pixel-Rätsel.",
      "Eine Lesespalte für Artikel (~70 Zeichen). Navigation daneben, nicht im Text.",
      "Karten (Widgets) haben Innenabstand 16–20 und große Ecken (16–22).",
      "Gruppen in Einstellungen: eine Karte, darin Zeilen, 1-Pixel-Separator in Systemfarbe, nicht schwarz.",
    ]},
    { type: "h2", id: "material", text: "Materialien und Farbe" },
    { type: "p", text: "iOS-Leisten sind oft transluzent: Hintergrund + blur + saturate. Semantikfarben heißen Label, Secondary Label, Separator, System Background, Secondary System Grouped Background. In Dunkelmodus wird die Hierarchie invertiert, die Bedeutung nicht: Blau bleibt „klickbar“, Rot bleibt „zerstörerisch“, Grün bleibt „ok/an“." },
    {
      type: "kvs",
      items: [
        { key: "System Blue", value: "Aktionen, Links (#007AFF hell / #0A84FF dunkel)" },
        { key: "Grouped Background", value: "Die graue Bühne hinter weißen Karten" },
        { key: "Fill", value: "Dezent graue Buttons, Suche, Chips" },
      ],
    },
    { type: "h2", id: "widgets", text: "Widgets: Mini-Apps, keine Sticker" },
    { type: "p", text: "Ein Widget zeigt den Zustand einer App auf einen Blick und hat eine oder zwei klare Tiefen: tippen öffnet die App oder wechselt eine Ansicht. Keine winzigen, untreffbaren Buttons. Größen: small / medium / large (und Lock Screen / Watch als extra enge Formate)." },
    {
      type: "steps",
      items: [
        { title: "Eine Zahl oder ein nächster Schritt", body: "„3 Kapitel offen“ ist ein Widget. „Willkommen auf unserer innovativen Plattform“ ist es nicht." },
        { title: "Wenige Typostufen", body: "Caption oben, große Zahl, ein Satz. Fertig." },
        { title: "Gleiche Margins in der Familie", body: "Small und medium sollen verwandt aussehen, nicht wie zwei Startups." },
        { title: "Dunkel tauglich", body: "Keine schwarzen Schatten-PNGs. Farben über Tokens." },
      ],
    },
    { type: "h2", id: "layout-apps", text: "App-Struktur" },
    { type: "ul", items: [
      "Tab Bar unten auf dem iPhone: 3–5 Ziele, immer dieselben.",
      "Auf dem iPad / Desktop: Sidebar links, Inhalt rechts (genau wie dieser Leitfaden).",
      "Modale Blätter (Sheets) für kurze Aufgaben, nicht für die ganze App.",
      "Navigation: große Titel, die beim Scrollen kompakt werden.",
      "Leere Zustände erklären die nächste Handlung, sie entschuldigen sich nicht.",
    ]},
    {
      type: "example",
      title: "Prompt für eine KI, die UI bauen soll",
      prompt:
        "Baue ein Einstellungs-Screen im Apple-HIG.\n- Grouped lists, nicht ein langes Formular.\n- Large Title „Einstellungen“.\n- Zeilenhöhe ~44px Trefferfläche.\n- Systemfarben, Dark Mode über Tokens.\n- Keine Schatten-Regenwälder, kein Gradient-Button.\n- Eine Sektion Konto, eine Sektion Darstellung, eine Sektion Info.",
    },
    {
      type: "callout",
      kind: "tip",
      title: "Was du weglässt",
      text: "Kein Comic-Sans-Effekt, keine 12 Call-to-Action-Farben, keine Tooltips auf jedem Wort. Stille ist Teil des Designs. Bewegung nur, wenn sie Orientierung gibt (Sheet kommt von unten, nicht von irgendwo).",
    },
    {
      type: "callout",
      kind: "try",
      title: "Widget-Skizze",
      text: "Zeichne auf Papier ein Medium-Widget für diesen Leitfaden: Kapitelname, Fortschritt, ein Button „Weiterlesen“. Dann vergleiche mit der Startseite hier – die Kacheln sind genau diese Idee im Web.",
    },
  ],
};
