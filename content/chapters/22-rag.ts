import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "rag-daten",
  title: "Daten, Dateien, RAG",
  subtitle: "Wie du der KI deine Unterlagen gibst, ohne das ganze Archiv in den Prompt zu kippen",
  section: "profi",
  order: 22,
  minutes: 16,
  tags: ["rag", "embeddings", "retrieval", "pdf", "wissen", "chunking"],
  summary:
    "RAG heißt: erst passende Stücke suchen, dann das Modell mit diesen Stücken antworten lassen. Besser als „hier sind 400 PDFs, viel Glück“, ehrlicher als feintunen für jedes FAQ.",
  blocks: [
    { type: "p", text: "Modelle haben ein Ablaufdatum im Kopf (Trainingscutoff) und kennen eure Vereinsordnung nicht. Du hast drei Wege: alles in den Chat legen (bricht am Kontext), das Modell teuer nachtrainieren (selten nötig), oder Retrieval: erst suchen, dann fragen." },
    { type: "h2", id: "einfach", text: "Zuerst das Dumme, das oft reicht" },
    {
      type: "ol",
      items: [
        "Eine Datei, eine Frage: Anhang im Chat / Cursor @file.",
        "Ein Projektordner mit den 10 kanonischen PDFs (Claude-Projekt, GPT, Gem).",
        "Die Suche dieses Handbuchs: alles liegt als Text im Repo, Volltext reicht ohne Vektoren.",
      ],
    },
    { type: "p", text: "RAG braucht ihr, wenn die Menge groß ist, ständig wächst, oder viele ähnliche Dokumente existieren (500 Verträge, 10 000 Tickets)." },
    { type: "h2", id: "wie", text: "Wie RAG grob läuft" },
    {
      type: "steps",
      items: [
        { title: "Schneiden (Chunking)", body: "Texte in Stücke mit Überlappung, oft nach Überschriften, nicht mitten im Satz." },
        { title: "Einbetten", body: "Jedes Stück wird ein Zahlenvektor („Bedeutung als Koordinate“)." },
        { title: "Index", body: "Eine Datenbank, die ähnliche Vektoren findet (plus oft normale Stichwortsuche)." },
        { title: "Frage einbetten", body: "Die Nutzerfrage wird ebenfalls Vektor." },
        { title: "Top-Stücke + Prompt", body: "„Antworte nur aus diesen Passagen, zitiere Datei+Seite, sag wenn nichts passt.“" },
      ],
    },
    {
      type: "example",
      title: "Systemprompt für RAG",
      prompt:
        "Benutze ausschließlich die Abschnitte unter QUELLEN.\nWenn die Antwort nicht darin steht: „Dafür habe ich keine Stelle.“\nZitiere Dateiname.\nKeine Gesetze erfinden.",
    },
    {
      type: "callout",
      kind: "pitfall",
      title: "Müll rein, schlaue Lüge raus",
      text: "Schlechte Scans, doppelte Versionen, veraltete Preise im Index: das Modell klingt frisch und ist falsch. Pflege des Archivs schlägt ein extra großes Embedding-Modell.",
    },
    { type: "h2", id: "dateiformate", text: "Dateien in der Praxis" },
    {
      type: "table",
      headers: ["Format", "Tipp"],
      rows: [
        ["Markdown / Text", "Ideal. So ist dieses Handbuch durchsuchbar."],
        ["PDF", "Text-PDFs gut, reine Scan-Bilder brauchen OCR."],
        ["Docx", "Oft ok, Layout-Müll vorher putzen."],
        ["Tabellen", "Struktur halten, nicht in Prosasalat verwandeln."],
        ["Bilder von Whiteboards", "Multimodales Modell oder erst transkribieren."],
      ],
    },
    {
      type: "callout",
      kind: "try",
      title: "Ohne Datenbank",
      text: "Nimm 5 Markdown-Dateien, baue eine Mini-Suche wie in diesem Leitfaden (Wort falten, Treffer listen). Das ist Retrieval. Vektoren kommen später, wenn das nicht mehr reicht.",
    },
  ],
};
