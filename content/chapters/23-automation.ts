import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "automation",
  title: "Automation & Alltag",
  subtitle: "Shortcuts, Mail-Entwürfe, Kalender, wiederkehrende Prompts – KI in den Tag falten",
  section: "profi",
  order: 23,
  minutes: 12,
  tags: ["automation", "shortcuts", "zapier", "make", "n8n", "alltag", "prompt library"],
  summary:
    "Die leise Power-User-Stufe: dieselben guten Prompts speichern, kleine Brücken zwischen Apps, menschliche Freigabe vor dem Senden.",
  blocks: [
    { type: "p", text: "Du musst keine Firma für Agenten gründen. Drei gespeicherte Prompts und ein Shortcut, der markierten Text umschreibt, ändern den Alltag mehr als ein halbfertiges Startup." },
    { type: "h2", id: "bibliothek", text: "Eine Prompt-Bibliothek, eine Seite" },
    {
      type: "ul", items: [
        "Umschreiben: klarer, kürzer, Du-Form, keine Floskeln.",
        "Gegenlesen: „Finde unklare Stellen und fehlende Fakten, keine Stil- lobhudelei.“",
        "Meeting: Stichpunkte → Aufgaben mit Owner und Datum, Unklares als Fragen.",
        "Code: „Erkläre den Diff einem Junior, dann liste Risiken.“",
      ],
    },
    { type: "h2", id: "shortcuts", text: "Auf dem iPhone / Mac" },
    {
      type: "steps",
      items: [
        { title: "Kurzbefehl mit Textübergabe", body: "Ausgewählten Text in eine KI-Aktion oder in die Zwischenablage plus festem Prompt." },
        { title: "Nicht auto-senden", body: "Ausgabe in einem Fenster zeigen. Du tippst auf Senden in Mail." },
        { title: "Fokusfilter", body: "Arbeits-Shortcut darf nicht auf das private Fotoalbum." },
      ],
    },
    { type: "h2", id: "zaehne", text: "Zapier, Make, n8n" },
    { type: "p", text: "Diese Werkzeuge starten, wenn etwas passiert (neue Tabellenzeile, neues Issue) und rufen dann eine KI-API. Gut für: Ticket zusammenfassen, Draft-Antwort, Übersetzen. Schlecht für: unbeaufsichtigtes Veröffentlichen, unbeaufsichtigtes Löschen." },
    {
      type: "example",
      title: "Gesunder Automations-Prompt",
      prompt:
        "Eingabe: {issue_body}\nAusgabe JSON: { \"titel_klar\": \"\", \"typ\": \"bug|idee|frage\", \"naechster_schritt\": \"\" }\nWenn Infos fehlen, typ=frage und naechster_schritt ist EINE Rückfrage.",
    },
    {
      type: "callout",
      kind: "warn",
      title: "Kettenreaktion",
      text: "Eine Automation, die Mails schreibt, die wieder Automationen triggern, ist ein Flutlicht. Immer: Rate-Limits, Dry-Run, Label „Entwurf“.",
    },
    {
      type: "callout",
      kind: "try",
      title: "Ein Kurzbefehl heute",
      text: "Speichere den Umschreib-Prompt in einem Notizfile. Nächste Mail: Text markieren, umschreiben lassen, selbst abschicken. Wenn das sitzt, darfst du über n8n nachdenken – nicht umgekehrt.",
    },
  ],
};
