import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "tokens-kontext",
  title: "Tokens, Kontext, Kosten",
  subtitle: "Warum Chats plötzlich „vergessen“, was eine Million Token heißt, und wie Preise entstehen",
  section: "einstieg",
  order: 5,
  minutes: 12,
  tags: ["token", "kontext", "preis", "fenster", "context window", "kosten"],
  summary:
    "Token sind Wortstücke. Das Kontextfenster ist der Tisch, auf dem alle Zettel liegen. Was nicht auf den Tisch passt, existiert für das Modell nicht.",
  blocks: [
    { type: "p", text: "Ein Token ist ein Stück Text: oft ein kurzes Wort, oft eine Silbe, bei Code oft ein Symbol. „Hallo“ kann ein Token sein, „Schifffahrt“ mehrere. Grobe Alltagsregel für Deutsch: 1000 Token ≈ 700–750 Wörter." },
    { type: "h2", id: "fenster", text: "Das Kontextfenster ist ein Tisch, kein Gedächtnis" },
    { type: "p", text: "Alles, was das Modell „weiß“ in diesem Moment, liegt auf dem Tisch: Systemprompt, deine Nachrichten, seine Antworten, angehängte Dateien, Tool-Ergebnisse. Wird der Tisch voll, schneidet das Produkt alte Teile ab oder fasst zusammen. Deshalb „vergisst“ ein langer Chat den Anfang." },
    {
      type: "kvs",
      items: [
        { key: "Input-Token", value: "Was du (und das System) hineingibst. Kostet." },
        { key: "Output-Token", value: "Was das Modell schreibt. Kostet meist mehr als Input." },
        { key: "Cached Tokens", value: "Manche APIs verbilligen wiederholte Präfixe (gleicher langer Systemprompt)." },
      ],
    },
    {
      type: "example",
      title: "Warum die Antwort dünner wird",
      scene: "Du hast 40 Nachrichten über ein Spielkonzept gewechselt.",
      prompt: "„Erinnerst du dich an den Namen der Prinzessin aus Nachricht 2?“",
      result: "Wenn der Name aus dem Fenster gefallen ist: nein, oder es wird geraten. Lösung: die wichtigen Fakten oben in einem „Projekt-Zettel“ wiederholen oder in Cursor-Rules / Claude-Projekt / GPT-Custom-Instructions speichern.",
    },
    { type: "h2", id: "kosten", text: "Kosten denken wie Strom" },
    { type: "p", text: "Starke Modelle sind teurer pro Token. Lange PDFs als Anhang können mehr kosten als die eigentliche Frage. Ein Agent, der 30 Dateien liest, verbrennt Input. Deshalb: kleine, gezielte Ausschnitte schlagen „hier ist das ganze Repo, viel Glück“." },
    {
      type: "table",
      headers: ["Situation", "Günstig", "Teuer"],
      rows: [
        ["Kurze Frage, kurzer Tipp", "Haiku / Flash / Mini", "Opus / Pro / Thinking-Max"],
        ["Ganzes Buch anhängen", "selten nötig", "fast immer",],
        ["Agent ändert 1 Funktion", "Datei + Test nennen", "ganzes Monorepo ohne Hinweis"],
      ],
    },
    { type: "h2", id: "praktisch", text: "Praktische Tricks" },
    {
      type: "steps",
      items: [
        { title: "Neuer Chat für neues Thema", body: "Misch nicht Steuererklärung und Python-Spiel. Getrennte Tische, klarerer Kopf." },
        { title: "Einen Kanon pflegen", body: "Ein kurzes Briefing: Ziel, Ton, Verbote, Beispiele. Das kopierst du oder speicherst es im Produkt." },
        { title: "Große Dateien schneiden", body: "Statt 200 Seiten PDF: die 8 Seiten Kapitel plus die Frage. Oder vorher selbst zusammenfassen." },
        { title: "Modelle staffeln", body: "Entwurf mit einem schnellen Modell, Feinschliff mit einem starken – spart Geld und Nerven." },
      ],
    },
    {
      type: "callout",
      kind: "info",
      title: "„1 Million Token Kontext“",
      text: "Großes Fenster heißt nicht, dass das Modell die Mitte genauso scharf liest wie Anfang und Ende. Wichtiges an den Rand: oben die Regeln, unten die aktuelle Frage. Mitte = Belege.",
    },
  ],
};
