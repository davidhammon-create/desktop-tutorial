import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "willkommen",
  title: "Willkommen",
  subtitle: "Wie du dieses Handbuch benutzt – und in welcher Reihenfolge",
  section: "einstieg",
  order: 1,
  minutes: 8,
  tags: ["start", "lernpfad", "überblick", "kinder", "anfänger"],
  summary:
    "Der KI Leitfaden ist ein Schritt-für-Schritt-Handbuch: zuerst verstehen, dann prompten, dann Werkzeuge, dann selbst bauen.",
  blocks: [
    { type: "p", text: "Du brauchst kein Vorwissen. Wenn du eine Suchleiste bedienen kannst, reicht das. KI ist kein Zauber und kein Roboter mit Gefühlen. Es ist ein Werkzeug, das Text, Bilder, Code und Stimmen vorhersagt – sehr schnell, oft hilfreich, manchmal falsch." },
    { type: "p", text: "Dieses Handbuch ist so gebaut, dass ein Kind die Analogien versteht und ein Power-User die genauen Schritte, Befehle und Fallen findet. Jedes Kapitel hat: eine kurze Erklärung, nummerierte Schritte, ein konkretes Beispiel, und typische Fehler." },
    { type: "figure", name: "prompt-loop", caption: "Vier Züge, die du immer wiederholst: Ziel, Rolle, Beispiel, Prüfung." },
    { type: "h2", id: "wie-lesen", text: "Wie du lesen sollst" },
    {
      type: "steps",
      items: [
        { title: "Ein Kapitel, eine Übung", body: "Lies nicht zehn Seiten und mach nichts. Am Ende jedes Kapitels steht „Jetzt selbst“. Mach das wirklich – am Handy, im Browser, in Cursor." },
        { title: "Suche statt Scrollen", body: "Oben links oder mit ⌘K / Strg+K suchst du in allen Kapiteln. Tippe Wörter wie „Pull Request“, „API-Key“ oder „Halluzination“." },
        { title: "Hell oder dunkel", body: "Der Schalter oben rechts folgt Apple-HIG: gleiche Abstände, gleiche Typo, andere Farben. Wähle, was deine Augen mögen." },
        { title: "Als gelesen markieren", body: "Der grüne Punkt in der Seitenleiste ist dein Fortschritt – nur auf diesem Gerät, nichts wird in die Cloud geschickt." },
      ],
    },
    { type: "h2", id: "lernpfade", text: "Drei Lernpfade" },
    {
      type: "table",
      headers: ["Wenn du…", "Dann starte hier", "Danach"],
      rows: [
        ["noch nie mit KI gesprochen hast", "Was ist KI?", "Sicherheit → Prompten → ein Chat-Produkt"],
        ["websites oder Apps bauen willst", "Cursor", "GitHub → CLI → APIs → App bauen"],
        ["Daten zu Hause behalten willst", "Lokale KIs", "Sicherheit → Ollama → Modelle wählen"],
      ],
    },
    {
      type: "callout",
      kind: "try",
      title: "Zwei Minuten",
      text: "Öffne die Suche, tippe „Hallo Welt“, und öffne das erste Ergebnis. Wenn das klappt, funktioniert das Handbuch.",
    },
    { type: "h2", id: "was-nicht", text: "Was dieses Buch nicht ist" },
    { type: "ul", items: [
      "Kein Werbeprospekt für ein einzelnes Produkt. Claude, Gemini, Grok, Cursor und ChatGPT kommen alle vor – mit Stärken und Grenzen.",
      "Kein Video-Kurs. Text, Schritte, Grafiken. Videos kommen erst, wenn der Rest fertig ist.",
      "Kein Versprechen, dass KI immer recht hat. Sie halluziniert. Du prüfst.",
    ]},
    { type: "quote", text: "Behandle KI wie einen sehr schnellen Praktikanten: brillant vorbereitet, aber nicht in deiner Küche gewesen.", cite: "Leitidee" },
  ],
};
