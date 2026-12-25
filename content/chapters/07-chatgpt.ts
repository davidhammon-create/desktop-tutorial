import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "chatgpt",
  title: "ChatGPT",
  subtitle: "Das Vergleichsprodukt: Chat, GPTs, Suche, Memory – und wann du etwas anderes nimmst",
  section: "werkzeuge",
  order: 7,
  minutes: 14,
  tags: ["chatgpt", "openai", "gpt", "custom gpts", "memory"],
  summary:
    "ChatGPT ist das bekannteste Chat-Produkt auf GPT-Modellen. Gut für Alltag, Plugins/GPTs und schnelle Entwürfe. Für langen Code oft Cursor, für sehr lange Dokumente oft Claude, für Google-Welt Gemini.",
  blocks: [
    { type: "p", text: "ChatGPT ist eine App und Website von OpenAI. Darunter liegen GPT-Modelle. Du siehst ein Chatfenster, optional Websuche, Datei-Upload, Bild, Stimme, Custom GPTs und in manchen Tarifen Memory. Das Produkt ist der Allrounder, an dem viele Menschen KI zum ersten Mal anfassen." },
    { type: "h2", id: "wann", text: "Wann ChatGPT die richtige Schublade ist" },
    { type: "ul", items: [
      "Schnelle Alltagsfragen, Umformulieren, Brainstorming.",
      "Ein GPT für eine wiederkehrende Mini-Aufgabe (z. B. „Meeting-Notizen in Bulletpoints“).",
      "Vergleichsanker: Wenn ein anderes Tool seltsam antwortet, dieselbe Frage hier stellen.",
    ]},
    { type: "h2", id: "start", text: "In fünf Schritten startklar" },
    {
      type: "steps",
      items: [
        { title: "Konto anlegen", body: "Über die offizielle ChatGPT-Website oder App. Familien- oder Schulregeln beachten, kein geteiltes Passwort." },
        { title: "Custom Instructions füllen", body: "Wer du bist (ohne Geheimnisse), wie du Anrede willst, was nie passieren soll. Das ist dein System-Zettel." },
        { title: "Modell bewusst wählen", body: "Alltag: das schnelle. Schwere Pläne, knifflige Logik: das stärkere / denkende, wenn angeboten." },
        { title: "Suche nur wenn nötig", body: "Aktuelle Preise, News, Doku: Suche an. Reine Stil-Arbeit: aus, sonst rauscht das Netz rein." },
        { title: "GPTs sparsam", body: "Ein GPT = eine Aufgabe. Zehn GPTs, die alles können, sind wieder nur ein Chat." },
      ],
    },
    {
      type: "example",
      title: "Custom Instruction, die hilft",
      prompt:
        "Antworte auf Deutsch, Du-Form, kurze Absätze.\nWenn du Fakten behauptest, markiere Unsicheres.\nCode: vollständig, mit Kommentar warum, nicht nur Fragmente.\nFrage nach, wenn das Ziel fehlt.",
    },
    { type: "h2", id: "vergleich", text: "Im Vergleich" },
    {
      type: "table",
      headers: ["Thema", "ChatGPT", "Lieber anders"],
      rows: [
        ["Langer Vertrag / Buch", "geht, Fenster je nach Modell", "Claude oft geduldiger mit sehr langen Texten"],
        ["Repo umbauen", "Code kopieren", "Cursor / Claude Code"],
        ["Google-Docs / Gmail", "Export, Copy", "Gemini in Workspace"],
        ["X / Echtzeit-Meme-Kultur", "Suche", "Grok näher an X"],
        ["Lokal ohne Cloud", "nein", "Ollama"],
      ],
    },
    {
      type: "callout",
      kind: "pitfall",
      title: "Memory ohne Kontrolle",
      text: "Wenn Memory an ist, speichert das Produkt Dinge über dich. Öffne die Memory-Liste, lösche Irrtümer. Für sensible Themen: temporärer Chat oder Memory aus.",
    },
    {
      type: "callout",
      kind: "try",
      title: "Ein GPT für deinen Stil",
      text: "Erstelle ein GPT (oder ein Gem / Claude-Projekt, wenn du woanders bist) mit 3 Beispiel-E-Mails von dir. Auftrag: „Schreib neue Mails in genau diesem Tempo, ohne neue Floskeln.“ Teste mit einer Absage.",
    },
  ],
};
