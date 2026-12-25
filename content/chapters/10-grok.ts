import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "grok",
  title: "Grok",
  subtitle: "xAI: schnelle Zunge, X-Nähe, und als Modell in Cursor",
  section: "werkzeuge",
  order: 10,
  minutes: 12,
  tags: ["grok", "xai", "x", "twitter", "cursor"],
  summary:
    "Grok ist das Modell von xAI und das Chat-Produkt rund um X/grok.com. Stärken: Tempo, direkter Ton, Nähe zu öffentlichen X-Inhalten. In Cursor ein weiteres starkes Werkzeugmodell.",
  blocks: [
    { type: "p", text: "Grok fühlt sich oft weniger wie ein höflicher Concierge an und mehr wie ein schneller Kollege. Das hilft bei Brainstorming und Formulierungen, die nicht nach Unternehmensbroschüre klingen. Es verpflichtet dich trotzdem zur Prüfung: Nähe zu X heißt nicht, dass jeder Post wahr ist." },
    { type: "h2", id: "wo", text: "Wo du Grok triffst" },
    { type: "ul", items: [
      "Die Grok-App / grok.com bzw. X-Oberfläche – Chat, Bilder je nach Stand der Produktpalette.",
      "Als Modellwahl in Cursor und anderen IDEs.",
      "Über die xAI-API, wenn du Grok in eigene Apps hängst (Keys wie immer geheim).",
    ]},
    { type: "h2", id: "staerken", text: "Stärken sinnvoll nutzen" },
    {
      type: "table",
      headers: ["Gut", "Vorsicht"],
      rows: [
        ["Ideen, Namen, Tonalität, Gegenargumente", "Medizin, Recht, Finanzberatung"],
        ["Öffentliche Diskurse, Memes, Trend-Lesen", "Einzelne Posts als Quelle ohne Gegenprobe"],
        ["Schnelle Code-Skizzen in der IDE", "Unbetreutes Refactoring über 40 Dateien"],
      ],
    },
    {
      type: "example",
      title: "Ton, der nicht nach Behörde klingt",
      prompt: "Schreib eine Produktankündigung für eine Taschenlampe, 80 Wörter, deutsch, trocken-witzig, keine Superlative, kein „revolutionär“, eine konkrete Zahl (Akkulaufzeit 18 h) die ich vorgegeben habe.",
      result: "Wenn die Zahl von dir kommt, darf sie in den Text. Zahlen, die Grok selbst einsetzt, streichst du oder ersetzt du.",
    },
    { type: "h2", id: "cursor", text: "Grok in Cursor" },
    { type: "p", text: "In Cursor ist Grok ein Modell unter mehreren. Nutze es zum Beispiel für: schnelle Erklärungen einer Datei, alternative Implementierungen, Commit-Messages, Tests. Für sehr lange, vorsichtige Refactors bleibt oft Claude oder ein denkendes GPT-Modell die ruhigere Wahl. Wechseln ist erlaubt – Modelle sind Werkzeuge, keine Fußballvereine." },
    {
      type: "steps",
      items: [
        { title: "Selbe Aufgabe, zwei Modelle", body: "Nimm eine Funktion, lass Grok und Claude je einen Test schreiben. Vergleiche Lesbarkeit, nicht nur „ob es läuft“." },
        { title: "Regeln bleiben", body: "Cursor-Rules gelten unabhängig vom Modell. Schreib dorthin, was immer stimmen muss." },
        { title: "Suche und X trennen", body: "Wenn du aktuelle X-Debatten zusammenfasst: sag „kennzeichne Gerüchte“. Sonst landet Stimmung als Fakt." },
      ],
    },
    {
      type: "callout",
      kind: "pitfall",
      title: "Witz ist kein Freibrief",
      text: "Ein lockerer Ton verführt dazu, beleidigende oder falsche Inhalte durchzuwinken. Du veröffentlichst. Die Filter des Produkts ersetzen keine Haltung.",
    },
    {
      type: "callout",
      kind: "try",
      title: "Der Gegenredner",
      text: "„Ich will eine App für Vereinsbeiträge. Greif den Plan in 8 harten Fragen an. Keine Schmeicheleien.“ Dann beantwortest du die Fragen selbst – das ist Produktarbeit, nicht Chat-Theater.",
    },
  ],
};
