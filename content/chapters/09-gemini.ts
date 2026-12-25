import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "gemini",
  title: "Gemini",
  subtitle: "Google: Workspace, AI Studio, multimodale Alltags-KI, Gemma lokal",
  section: "werkzeuge",
  order: 9,
  minutes: 15,
  tags: ["gemini", "google", "ai studio", "workspace", "gemma", "imagen", "veo"],
  summary:
    "Gemini ist Googles Modellfamilie und Chat-Produkt. Stärken: Google-Konto-Welt (Docs, Gmail, YouTube, Drive), multimodale Eingaben, AI Studio zum Prototypen, Gemma zum lokalen Experiment.",
  blocks: [
    { type: "p", text: "Gemini lebt an mehreren Adressen, und das verwirrt Anfänger. gemini.google.com ist der Chat. In Gmail und Docs tauchen Seitenleisten auf. Google AI Studio ist die Werkbank für Prompts und API-Keys. Vertex AI ist die Firmenvariante in der Google Cloud. Gemma sind offen gewichtete Modelle, die du lokal fahren kannst." },
    { type: "h2", id: "wann", text: "Wann Gemini glänzt" },
    { type: "ul", items: [
      "Du arbeitest sowieso in Google Docs / Tabellen / Drive.",
      "Du willst ein Foto, ein PDF und eine Frage in einem Rutsch.",
      "Du baust einen Prototyp in AI Studio und klickst dich zur API.",
      "YouTube-Transkripte, Maps-Alltag, Recherche mit Google-Suche im Produkt.",
    ]},
    { type: "h2", id: "chat", text: "Der Gemini-Chat, sinnvoll benutzt" },
    {
      type: "steps",
      items: [
        { title: "Gems (wiederkehrende Rollen)", body: "Wie Custom GPTs: „Vereins-Protokollant“, „Mathe-Nachhilfe ohne Lösung verraten“. Eine Aufgabe pro Gem." },
        { title: "Apps bewusst verknüpfen", body: "Wenn das Produkt Drive oder Gmail anbinden kann: nur die Konten, die du wirklich meinst. Privates und Vereins-Konto nicht mischen." },
        { title: "Modellstufe wählen", body: "Flash-ähnliche Stufen: Tempo und Preis. Pro-Stufen: tiefe Pläne, Code, knifflige PDFs." },
        { title: "Bilder und Video", body: "Imagen- und Veo-Funktionen sitzen oft in derselben Google-Welt. Prompts wie im Medien-Kapitel: Subjekt, Licht, was nicht rein darf." },
      ],
    },
    {
      type: "example",
      title: "Workspace-Alltag",
      scene: "Du hast ein langes Team-Doc und 40 Mail-Threads.",
      prompt: "Lies das Doc „Q2-Plan“ (angehängt). Baue eine Tabelle: Vorhaben, Owner, Frist, Risiko. Danach 5 E-Mail-Entwürfe auf Deutsch, Du-Form, unter 90 Wörter, ohne das Wort synergie.",
      result: "Nützlich, wenn das Doc wirklich angehängt ist. Ohne Anhang halluziniert jedes Modell Owner-Namen.",
    },
    { type: "h2", id: "studio", text: "AI Studio: vom Klick zur API" },
    { type: "p", text: "AI Studio ist der Ort, an dem du Systemprompt, Temperatur und Modell einstellst und denselben Prompt als Code-Snippet bekommst. Für den Sprung in deine App: Kapitel APIs. Lege den Key nie ins Git." },
    {
      type: "callout",
      kind: "warn",
      title: "Konto ist Kontext",
      text: "Gemini in Workspace kann auf Daten zugreifen, die du freigibst. Das ist Macht und Risiko. Schul-Accounts, Familienfreigaben, geteilte Drives: vorher klären, was die KI sehen darf.",
    },
    { type: "h2", id: "gemma", text: "Gemma und lokal" },
    { type: "p", text: "Gemma-Modelle kannst du über Ollama oder ähnliche Runner lokal starten. Sie sind nicht „das volle Gemini“, sondern eigene, offenere Gewichte. Gut zum Lernen und für private Notizen. Schwere Agentenarbeit bleibt oft bei den großen Cloud-Modellen." },
    {
      type: "callout",
      kind: "try",
      title: "Ein Gem für die Schule oder den Verein",
      text: "Auftrag: „Du bist Trainer. Du erklärst, du verrätst nicht die Hausaufgaben-Lösung. Stelle Gegenfragen. Sprache einfach.“ Teste mit „Ich soll die Photosynthese erklären und habe keine Lust.“",
    },
  ],
};
