import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "glossar",
  title: "Glossar",
  subtitle: "Die Wörter, die in Chats, Docs und Meetings fallen – in klarer Sprache",
  section: "nachschlagen",
  order: 24,
  minutes: 10,
  tags: ["glossar", "begriffe", "lexikon", "definition"],
  summary:
    "Kurze Definitionen für Token, Halluzination, RAG, MCP, Temperature, Fine-Tuning und die anderen Wörter, die tun, als wären sie selbstverständlich.",
  blocks: [
    {
      type: "kvs",
      items: [
        { key: "Agent", value: "Modell in einer Schleife mit Werkzeugen und einem Ziel, nicht nur einer Antwort." },
        { key: "API", value: "Programmierschnittstelle: Maschinen bestellen per HTTP statt über die Chat-UI." },
        { key: "Artifact", value: "Bei Claude: eine Fläche für das entstehende Dokument oder Mini-UI." },
        { key: "Checkpoint / Weights", value: "Die gespeicherten Zahlen des Modells nach dem Training." },
        { key: "Context window", value: "Wie viel Text gleichzeitig auf dem Tisch liegt." },
        { key: "Embedding", value: "Text als Zahlenliste, damit Ähnlichkeit berechenbar wird." },
        { key: "Fine-Tuning", value: "Ein fertiges Modell mit eigenen Beispielen weiter anpassen. Teuer, selten der erste Schritt – RAG und Prompts zuerst." },
        { key: "Halluzination", value: "Eine flüssige, falsche Behauptung." },
        { key: "HIG", value: "Human Interface Guidelines – Apples Regeln für klare Oberflächen." },
        { key: "JSON", value: "Strukturierter Text aus Klammern, den Maschinen leicht lesen." },
        { key: "LLM", value: "Large Language Model, großes Sprachmodell." },
        { key: "MCP", value: "Norm, mit der Tools an Modelle angesteckt werden." },
        { key: "Multimodal", value: "Nicht nur Text: Bilder, Audio, manchmal Video als Ein- oder Ausgabe." },
        { key: "Parameter", value: "Die Milliarde Zahlen; „70B“ ≈ Größenordnung, nicht Intelligenzgarantie." },
        { key: "Prompt", value: "Die Arbeitsanweisung an das Modell." },
        { key: "Quantisierung", value: "Zahlen gröber speichern, damit lokale Modelle auf die Platte passen." },
        { key: "RAG", value: "Retrieval-Augmented Generation: erst suchen, dann antworten." },
        { key: "Rate Limit", value: "Bremse: zu viele Anfragen, dann 429." },
        { key: "Systemprompt", value: "Die heimliche oder offene Rahmenanweisung über deinem Chat." },
        { key: "Temperature", value: "Wie sehr das Modell von der wahrscheinlichsten Fortsetzung abweichen darf." },
        { key: "Token", value: "Wortstück, die Abrechnungseinheit." },
        { key: "Tool / Function Call", value: "Das Modell wählt eine Funktion; die App führt sie aus." },
        { key: "Transformer", value: "Die Architektur hinter heutigen LLMs (Attention)." },
      ],
    },
    {
      type: "callout",
      kind: "tip",
      title: "Wort nicht gefunden?",
      text: "⌘K / die Suche oben. Viele Begriffe liegen in den Kapiteln, nicht nur hier.",
    },
  ],
};
