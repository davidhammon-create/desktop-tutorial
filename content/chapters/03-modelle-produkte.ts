import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "modelle-produkte",
  title: "Modelle vs. Produkte",
  subtitle: "GPT ist nicht ChatGPT. Claude ist nicht claude.ai. Das zu trennen, macht dich frei.",
  section: "einstieg",
  order: 3,
  minutes: 12,
  tags: ["modell", "produkt", "api", "chatgpt", "claude", "gemini", "grok", "cursor"],
  summary:
    "Ein Modell ist die Rechenmaschine. Ein Produkt ist die Hülle: Chat, Speicher, Tools, Preise, Regeln. Dieselbe Intelligenz kann in fünf Apps ganz anders wirken.",
  blocks: [
    { type: "p", text: "Viele sagen „ich nutze ChatGPT“, meinen aber das Modell, die App, den Verlauf und die Abo-Stufe durcheinander. Wenn etwas „dumm“ wirkt, liegt es oft an der Hülle: zu wenig Kontext, falsches Modell, ausgeschaltete Suche, abgeschnittener Chat." },
    { type: "figure", name: "brain-model", caption: "Modell = Motor. Produkt = Auto, Armaturen, Verkehrsregeln." },
    { type: "h2", id: "modell", text: "Was ein Modell ist" },
    { type: "p", text: "Ein Modell hat einen Namen (z. B. ein Claude-, Gemini- oder GPT-Modell) und Eigenschaften: wie lang der Kontext ist, wie teuer ein Token, ob es Bilder sehen kann, wie stark es Anweisungen folgt. Es hat keine Benutzeroberfläche. Du triffst es über eine App oder eine API." },
    { type: "h2", id: "produkt", text: "Was ein Produkt ist" },
    { type: "ul", items: [
      "Die Website oder App, in der du tippst.",
      "Speicher: Projekte, Custom Instructions, Memory, Cursor-Rules.",
      "Werkzeuge: Websuche, Code-Interpreter, Computer Use, MCP.",
      "Sicherheitsfilter, Nutzungsbedingungen, Preis, Rate-Limits.",
      "Team-Funktionen: Freigaben, Admin, Datenhaltung.",
    ]},
    {
      type: "table",
      headers: ["Du sagst", "Modell", "Produkt"],
      rows: [
        ["„ChatGPT“", "eine GPT-Version", "chat.openai.com / App, plus Memory, GPTs, Suche"],
        ["„Claude“", "Opus / Sonnet / Haiku", "claude.ai, Console, Claude Code, API"],
        ["„Gemini“", "Gemini-Modelle / Gemma", "gemini.google.com, AI Studio, Workspace"],
        ["„Grok“", "Grok-Modelle", "grok.com / X, und als Modell in IDEs"],
        ["„Cursor“", "wechselbar (Claude, GPT, Gemini, Grok…)", "der Editor mit Agent, Tab, Rules, MCP"],
      ],
    },
    { type: "h2", id: "warum-es-zaehlt", text: "Warum die Trennung zählt" },
    {
      type: "example",
      title: "Gleiches Modell, anderes Ergebnis",
      scene: "Du lässt dir eine Python-Funktion schreiben.",
      prompt: "Schreibe eine Funktion, die CSV einliest und Duplikate nach E-Mail entfernt.",
      result: "Im Chat bekommst du Code zum Kopieren. In Cursor schreibt der Agent die Datei, startet Tests und korrigiert Imports. Das Modell kann dasselbe sein – das Produkt ändert den Nutzen.",
    },
    {
      type: "callout",
      kind: "tip",
      title: "Modell wählen wie ein Werkzeug",
      text: "Alltag und lange Texte: ein schnelles, günstiges Modell. Harte Architektur, Rechtstext, kniffliger Code: das stärkste, das du bezahlen willst. Bilder im Chat: ein multimodales Modell. Privates Tagebuch: lokal (Ollama), nicht die Cloud.",
    },
    { type: "h2", id: "api-vs-chat", text: "Chat-App gegen API" },
    { type: "p", text: "In der Chat-App klickst du. Über die API spricht dein eigenes Programm mit dem Modell: du schickst Nachrichten als JSON und bekommst Text zurück. Dann baust du die Hülle selbst – Button, Datenbank, UI. Das steht im Kapitel APIs." },
    {
      type: "kvs",
      items: [
        { key: "Systemprompt", value: "Die heimliche Anweisung des Produkts („sei hilfreich, sei sicher“). Du siehst sie selten komplett." },
        { key: "Userprompt", value: "Was du tippst." },
        { key: "Tools", value: "Funktionen, die das Modell aufrufen darf: Suche, Datei lesen, Browser." },
        { key: "Temperature", value: "Wie mutig das Raten ist. Niedrig = nüchtern, hoch = sprunghaft." },
      ],
    },
    {
      type: "steps",
      items: [
        { title: "Notiere Produkt und Modell", body: "Öffne Claude, Gemini oder ChatGPT. Finde die Modellwahl (oft oben). Schreibe beides auf." },
        { title: "Schalte Extras bewusst", body: "Websuche an/aus. Das ändert, ob Fakten von heute kommen oder nur aus dem Training." },
        { title: "Dieselbe Frage an zwei Produkte", body: "„Fasse die letzten 7 Tage KI-Nachrichten in 5 Stichpunkten zusammen.“ Ohne Suche scheitern beide ähnlich. Mit Suche siehst du die Produktdifferenz." },
      ],
    },
  ],
};
