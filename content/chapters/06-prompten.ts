import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "prompten",
  title: "Prompten",
  subtitle: "Muster, Beispiele, Fallen – die Kernkompetenz, die alle Produkte schlägt",
  section: "prompten",
  order: 6,
  minutes: 22,
  tags: ["prompt", "prompting", "few-shot", "rolle", "kette", "pitfall"],
  summary:
    "Ein Prompt ist eine Arbeitsanweisung. Gute Prompts nennen Ziel, Leser, Format, Beispiele und Stopp-Kriterien. Schlechte Prompts klingen wie Wünsche an eine Glaskugel.",
  blocks: [
    { type: "p", text: "Prompten ist kein Zauberspruch. Es ist Briefeschreiben an jemanden, der sehr belesen ist, aber deinen Kühlschrank nicht kennt. Je mehr du Kontext, Ziel und Form lieferst, desto weniger muss das Modell raten." },
    { type: "figure", name: "prompt-loop", caption: "Die Viererkette: Ziel → Rolle → Beispiel → Prüfung. Dann wiederholen." },
    { type: "h2", id: "rezept", text: "Das Grundrezept (immer gleich)" },
    {
      type: "example",
      title: "Schablone, die du kopieren kannst",
      prompt:
        "Rolle: Du bist [z. B. geduldige Physik-Lehrerin].\nZiel: [was am Ende existieren soll].\nLeser: [Kind / Chef / ich selbst].\nFormat: [Stichpunkte / Tabelle / Code / 120 Wörter].\nRahmen: [Sprache Deutsch, keine Emojis, duzen].\nBeispiele: [1–2 Mini-Beispiele, wenn der Ton wichtig ist].\nNicht tun: [was schiefgehen könnte].\nFrage, bevor du rätst, wenn Infos fehlen.",
    },
    {
      type: "example",
      title: "Schwach gegen stark",
      scene: "Geburtstagsrede für Oma Inge, 80.",
      prompt: "Schwach: „Schreib eine Rede.“\nStark: „Schreib eine 2-Minuten-Rede auf Deutsch, warm, nicht kitschig. Oma Inge backt Sonntagskuchen, hasst lange Reden, liebt Gartenrosen. Keine Gesundheitswitze. Anrede: Liebe Inge. Schluss mit einem Satz, den Enkel mitsprechen können.“",
      result: "Die starke Version steuert Inhalt, Länge, Tabus und Rhythmus. Die schwache Version liefert Generic-Internet-Poesie.",
    },
    { type: "h2", id: "muster", text: "Muster, die Profis ständig nutzen" },
    {
      type: "table",
      headers: ["Muster", "Wann", "Mini-Satz"],
      rows: [
        ["Rolle", "Ton und Fachtiefe", "„Du bist Gärtner, keine Werbeagentur.“"],
        ["Few-Shot", "Format klauen", "„Hier sind 2 Beispiele. Schreib ein drittes im selben Raster.“"],
        ["Schritte denken", "Mathe, Debug, Pläne", "„Denke in kurzen Schritten. Antwort erst am Ende.“"],
        ["Rubrik", "Bewertung, Schule", "„Notiere nach: Klarheit 0–5, Fakten 0–5, Ton 0–5.“"],
        ["Red-Team", "Qualität", "„Finde 5 Löcher in deinem Entwurf, dann repariere sie.“"],
        ["Extraktion", "Unordnung", "„Gib nur JSON mit keys name, datum, risiko.“"],
        ["Lehrer-Modus", "Lernen", "„Erkläre, dann stelle mir 3 Fragen, warte auf meine Antwort.“"],
      ],
    },
    { type: "h3", id: "few-shot", text: "Few-Shot: zeig es, erkläre es nicht nur" },
    {
      type: "example",
      title: "Fehlerliste im Haus-Stil",
      prompt:
        "Wandle Fehlermeldungen um.\nBeispiel 1\nEin: FileNotFoundError: data.csv\nAus: Die Datei data.csv fehlt im Ordner. Lege sie neben das Skript.\nBeispiel 2\nEin: ZeroDivisionError\nAus: Es wurde durch 0 geteilt. Prüfe, ob ein Wert leer ist.\nJetzt:\nEin: ConnectionRefusedError: localhost:5432",
      result: "Die KI bleibt im gleichen Satzbau: Ursache in Menschensprache plus nächster Schritt.",
    },
    { type: "h3", id: "kette", text: "Aufgaben zerlegen statt alles auf einmal" },
    {
      type: "steps",
      items: [
        { title: "Sammeln", body: "„Stelle 10 Rückfragen, bevor du den Businessplan schreibst.“" },
        { title: "Struktur", body: "„Nur die Gliederung, noch kein Fließtext.“" },
        { title: "Kapitel", body: "„Schreib nur Kapitel 2, 200 Wörter, nüchtern.“" },
        { title: "Härten", body: "„Streiche Füllwörter. Markiere Behauptungen ohne Quelle mit [?].“" },
      ],
    },
    { type: "h2", id: "fallen", text: "Fallen" },
    { type: "ul", items: [
      "Höflichkeit ohne Inhalt: „Sei so nett und mach mal irgendwas Cooles.“",
      "Widersprüche: „Sehr kurz, aber vollständig, aber mit allen Edge-Cases, aber für Anfänger.“",
      "Unsichtbare Annahmen: Du meinst eure Firma, das Modell meint Silicon Valley.",
      "Zu viele Ziele in einer Nachricht: Logo, Vertrag, Datenbank, Marketing in einem Prompt.",
      "Nachgeben bei Halluzinationen: Wenn Zahlen auftauchen, die du nicht geliefert hast, zurückweisen.",
    ]},
    {
      type: "callout",
      kind: "pitfall",
      title: "„Mach es besser“",
      text: "Besser ist kein Maß. Sag: kürzer, genauer, weniger Adjektive, Überschrift unter 40 Zeichen, CTA in Du-Form.",
    },
    { type: "h2", id: "bilder-prompts", text: "Bild-Prompts sind eine andere Sprache" },
    { type: "p", text: "Bildmodelle wollen sichtbare Dinge: Subjekt, Licht, Blickwinkel, Material, was nicht vorkommen darf. „Ein schönes Logo“ ist leer. „Flaches Vektor-Icon, Apfel mit einem Blatt als Play-Taste, 2 Farben, viel Weißraum, kein Text, kein 3D-Glanz“ ist Arbeit." },
    {
      type: "callout",
      kind: "try",
      title: "10-Minuten-Training",
      text: "Nimm einen langweiligen Satz („Erklär Photosynthese“) und schreibe drei Prompts: für ein Kind, für ein Abitur, für eine Gärtnerin. Vergleiche Länge, Wörter, Analogien. Das ist Prompten.",
    },
    { type: "h2", id: "iteration", text: "Iteration schlägt den perfekten ersten Satz" },
    { type: "p", text: "Profis schreiben selten den einen Prompt. Sie führen ein kurzes Gespräch: Entwurf, Kritik, Enger-machen. Speichere, was funktioniert hat, in einem Notizfile – das wird dein persönliches Prompt-Buch." },
  ],
};
