import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "agenten",
  title: "Agenten & Workflows",
  subtitle: "Wenn die KI nicht nur antwortet, sondern plant, Werkzeuge nimmt und prüft",
  section: "profi",
  order: 20,
  minutes: 16,
  tags: ["agent", "workflow", "tools", "evals", "planung", "multi-agent"],
  summary:
    "Ein Agent ist ein Loop: Ziel verstehen, Handlung wählen, Werkzeug aufrufen, Ergebnis lesen, wiederholen, stoppen. Ohne klare Stopp-Regel wird er teuer und chaotisch.",
  blocks: [
    { type: "figure", name: "agent-graph", caption: "Ziel → Plan/Tool → Check. Der Mensch setzt das Ziel und liest den Check." },
    { type: "h2", id: "loop", text: "Der Loop in Zeitlupe" },
    {
      type: "ol",
      items: [
        "Beobachten: Was liegt vor? Dateien, Fehlermeldung, Ticket.",
        "Planen: 3–7 Schritte, nicht 40.",
        "Handeln: ein Tool (Datei lesen, Tests, Browser, API).",
        "Urteilen: Passt das Ergebnis zum Ziel?",
        "Stoppen: fertig, blockiert, oder Rückfrage.",
      ],
    },
    { type: "h2", id: "wann", text: "Wann ein Agent, wann ein Chat" },
    {
      type: "table",
      headers: ["Chat reicht", "Agent lohnt"],
      rows: [
        ["Einen Absatz umschreiben", "12 Dateien umbenennen plus Tests"],
        ["Idee sammeln", "Issue → Branch → Patch → PR-Text"],
        ["Eine Formel erklären", "CSV holen, bereinigen, Chart-Skript, README-Abschnitt"],
      ],
    },
    {
      type: "example",
      title: "Agent-Briefing",
      prompt:
        "Ziel: Die Suche findet auch „PR“ als Pull Request.\nWerkzeuge: Dateien lesen/schreiben, Tests.\nStopp: wenn search.test.ts grün oder nach 3 gescheiterten Testläufen mit Erklärung.\nNicht: UI-Framework wechseln, keine neuen Dependencies.",
    },
    { type: "h2", id: "evals", text: "Evals: sonst schwindelt der Fortschritt" },
    { type: "p", text: "Eine Eval ist ein fester Test für das Verhalten: „Bei Prompt X muss JSON mit key fehler rauskommen.“ Ohne Evals „fühlt sich“ Version 7 besser an. Mit Evals siehst du, ob du wirklich weniger Halluzinationen hast. Mini-Start: 10 echte Aufgaben, erwartete Stichworte, per Skript oder per Hand abhaken." },
    { type: "h2", id: "multi", text: "Mehrere Agenten" },
    { type: "p", text: "Ein Recherche-Agent, ein Schreib-Agent, ein Prüfer. Klingt erwachsen, verdoppelt oft Kosten. Erst ein Agent mit Rubrik „kritik dich selbst“, dann splitten, wenn die Arbeit klar trennbar ist." },
    {
      type: "callout",
      kind: "pitfall",
      title: "Endlosschleife",
      text: "Agenten, die immer noch einen Fix ansetzen. Harte Budgets: Schritte, Token, Minuten. Danach Mensch.",
    },
    {
      type: "callout",
      kind: "try",
      title: "Agent auf Papier",
      text: "Schreib ohne Computer die 5 Schritte, die ein Agent bräuchte, um deinen Vereinsnewsletter aus einem Pad-Dokument zu bauen. Wo müsste er dich fragen? Das sind deine Stopp-Regeln.",
    },
  ],
};
