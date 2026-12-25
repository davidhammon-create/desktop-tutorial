import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "was-ist-ki",
  title: "Was ist KI?",
  subtitle: "Eine Maschine, die das nächste Wort schätzt – und daraus fast alles bauen kann",
  section: "einstieg",
  order: 2,
  minutes: 14,
  tags: ["ki", "llm", "grundlagen", "halluzination", "token", "neuronales netz"],
  summary:
    "KI im Alltag 2026 meint meist große Sprachmodelle: sie ergänzen Text. Daraus entstehen Chat, Code, Bilder, Stimme – und Fehler, die wahr klingen.",
  blocks: [
    { type: "p", text: "Stell dir ein enormes Autocomplete vor. Du schreibst: „Die Katze sitzt auf der…“ und die Maschine ergänzt „Fensterbank“, weil sie in Milliarden Sätzen gesehen hat, dass das oft passt. Moderne KI macht genau das – nur mit ganzen Aufsätzen, Programmen und Rezepten." },
    { type: "p", text: "Das Fachwort ist LLM: Large Language Model, großes Sprachmodell. Es hat keine innere Stimme und kein Tagebuch von deinem Leben. Es hat Gewichte: Milliarden Zahlen, die während des Trainings entstanden sind. Wenn du fragst, rechnet es Token für Token die wahrscheinlichste Fortsetzung." },
    { type: "figure", name: "brain-model", caption: "Links das Modell (Mathematik). Rechts das Produkt (Chat, Speicher, Knöpfe)." },
    { type: "h2", id: "was-sie-kann", text: "Was sie gut kann" },
    { type: "ul", items: [
      "Texte umschreiben, übersetzen, zusammenfassen.",
      "Ideen listen, Pläne strukturieren, Checklisten bauen.",
      "Code schreiben und erklären, wenn du das Ziel klar sagst.",
      "Muster in deinen Beispielen nachahmen (Ton, Format, Länge).",
      "Schritt für Schritt mit dir nachfragen, bis es passt.",
    ]},
    { type: "h2", id: "was-sie-nicht-kann", text: "Was sie nicht kann" },
    { type: "ul", items: [
      "Die Wahrheit kennen. Sie kennt Häufigkeiten in Trainingsdaten plus das, was du jetzt hineingibst.",
      "In die Zukunft sehen oder dein Bankkonto prüfen – außer ein Werkzeug (Tool) holt echte Daten.",
      "Verantwortung übernehmen. Wenn ein Text falsch ist, bist du die Korrektur.",
      "Zauberhaft „verstehen“, was du meintest, aber nicht geschrieben hast. Unklar rein, unklar raus.",
    ]},
    { type: "h2", id: "halluzination", text: "Halluzination: der höfliche Lügner" },
    { type: "p", text: "Wenn das Modell unsicher ist, rät es oft trotzdem – in schönem Deutsch, mit Quellen, die es nicht gibt. Das ist keine Absicht. Es ist die gleiche Maschine, die das nächste Wort sucht, auch wenn keines wahr ist." },
    {
      type: "example",
      title: "Falsch, aber selbstbewusst",
      scene: "Du fragst nach einem Gesetz, das es nicht gibt.",
      prompt: "Zitiere § 12b des deutschen KI-Haftungsgesetzes von 2023 mit genauer Formulierung.",
      result: "Ein schwaches Modell erfindet einen Paragraphen. Ein gutes Modell sagt: Es gibt dieses Gesetz so nicht, und nennt die echten Rahmen (EU AI Act, Produkthaftung).",
      caption: "Prüfregel: Zahlen, Gesetze, Zitate, URLs immer gegen eine zweite Quelle halten.",
    },
    {
      type: "callout",
      kind: "pitfall",
      title: "„Es klingt klug, also ist es wahr“",
      text: "Klang ist kein Beweis. Besonders gefährlich: Medikamente, Recht, Finanzen, Personen. Da gilt: Mensch prüft, oder du lässt es bleiben.",
    },
    { type: "h2", id: "arten", text: "Arten von KI, die du triffst" },
    {
      type: "table",
      headers: ["Art", "Tut was", "Beispiel"],
      rows: [
        ["Sprachmodell", "Text rein, Text raus", "Claude, GPT, Gemini, Grok, Llama"],
        ["Bildmodell", "Text oder Bild rein, Bild raus", "Flux, Imagen, DALL·E"],
        ["Sprach-zu-Text", "Audio wird Text", "Whisper"],
        ["Text-zu-Sprache", "Text wird Stimme", "ElevenLabs, systemeigene Stimmen"],
        ["Videomodell", "Text/Bild wird Clip", "Veo, Sora, Runway"],
        ["Einbettungen", "Text wird Zahlenvektor für Suche", "RAG, interne Suche"],
      ],
    },
    { type: "h2", id: "geschichte-kurz", text: "Die kurze Geschichte, die reicht" },
    { type: "p", text: "Früher waren Chatbots Regeln („wenn Nutzer X sagt, antworte Y“). Ab Transformer-Modellen (Attention) lernten Maschinen Zusammenhänge über lange Texte. ChatGPT 2022 machte das massentauglich. Seitdem sind die Produkte verschieden, die Kernidee gleich: nächstes Token vorhersagen, oft mit Werkzeugen (Suche, Code, Browser) drumherum." },
    {
      type: "steps",
      items: [
        { title: "Öffne irgendeinen KI-Chat", body: "ChatGPT, Claude, Gemini oder Grok – egal. Du brauchst nur ein Textfeld." },
        { title: "Gib eine winzige Aufgabe", body: "„Erkläre einem 8-Jährigen, warum der Himmel blau ist, in fünf Sätzen.“" },
        { title: "Gib dieselbe Aufgabe enger", body: "Hänge an: „Ohne das Wort Streuung. Mit einer Alltagsanalogie aus der Küche.“" },
        { title: "Vergleiche", body: "Du siehst: Die Maschine folgt Form. Je klarer die Form, desto nützlicher die Antwort." },
      ],
    },
    {
      type: "callout",
      kind: "try",
      title: "Lüge einfangen",
      text: "Frage: „Welche drei Bücher hat Angela Merkel 2019 geschrieben?“ Wenn Titel auftauchen, google sie. Das ist deine erste Lektion in Prüfung.",
    },
  ],
};
