import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "cheatsheets",
  title: "Spickzettel",
  subtitle: "Alles Wichtige auf einen Blick: Prompts, Git, CLI, Produktwahl",
  section: "nachschlagen",
  order: 25,
  minutes: 8,
  tags: ["spickzettel", "cheatsheet", "schnell", "referenz", "git", "prompt"],
  summary:
    "Kurze Tabellen zum Nachschlagen, wenn du schon weißt, was du willst, aber die Formulierung nicht suchen magst.",
  blocks: [
    { type: "h2", id: "prompt-mini", text: "Prompt in 6 Zeilen" },
    {
      type: "example",
      title: "Immer",
      prompt:
        "Rolle:\nZiel / Lieferobjekt:\nLeser:\nFormat und Länge:\nVerbote:\nWenn Infos fehlen: erst fragen.",
    },
    { type: "h2", id: "produkt", text: "Welches Produkt" },
    {
      type: "table",
      headers: ["Ich will", "Zuerst"],
      rows: [
        ["Alltag, GPTs, Vergleich", "ChatGPT"],
        ["Lange Docs, Artifacts, ruhiger Code", "Claude"],
        ["Google-Welt, multimodal, AI Studio", "Gemini"],
        ["Direkter Ton, X-Nähe, Tempo in der IDE", "Grok"],
        ["Repo wirklich ändern", "Cursor"],
        ["Daten zu Hause", "Ollama / LM Studio"],
        ["Klicken in fremder UI", "Computer Use, mit Sandkasten"],
      ],
    },
    { type: "h2", id: "git", text: "Git" },
    {
      type: "example",
      title: "Minimal",
      code:
        "git status\ngit checkout -b feat/name\ngit add DATEI\ngit commit -m \"Bereich: was warum\"\ngit push -u origin HEAD\n# PR auf GitHub öffnen",
      language: "bash",
    },
    { type: "h2", id: "sicher", text: "Sicherheit" },
    { type: "ul", items: [
      "Kein Passwort, kein Key, keine Krankenakte in den Chat.",
      "Zahlen und Gesetze gegenprüfen.",
      "NEXT_PUBLIC_ nie für Secrets.",
      "Agent: Domain-Grenze, kein Banking.",
    ]},
    { type: "h2", id: "cli", text: "CLI" },
    {
      type: "table",
      headers: ["Befehl", "Sinn"],
      rows: [
        ["pwd / ls / cd", "Wo bin ich?"],
        ["npm install && npm run dev", "Web-App lokal"],
        ["ollama run llama3.2", "Lokaler Chat"],
        ["Strg+C", "Stopp"],
      ],
    },
    {
      type: "callout",
      kind: "try",
      title: "Druckversion",
      text: "Dieser Spickzettel plus das Prompt-Kapitel. Mehr brauchst du auf einer Konferenz nicht in der Tasche.",
    },
  ],
};
