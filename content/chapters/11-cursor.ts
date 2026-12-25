import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "cursor",
  title: "Cursor",
  subtitle: "Die KI-IDE: Tab, Chat, Agent, Rules, MCP – so arbeitest du wirklich damit",
  section: "werkzeuge",
  order: 11,
  minutes: 20,
  tags: ["cursor", "ide", "agent", "tab", "rules", "mcp", "cmd-k"],
  summary:
    "Cursor ist ein Code-Editor mit eingebauten Modellen. Du markierst, chattest, lässt einen Agenten Dateien ändern, und legst Rules fest, damit er eure Konventionen kennt.",
  blocks: [
    { type: "p", text: "Cursor sieht aus wie ein Verwandter von VS Code, ist aber um KI herum gebaut. Das Wichtige: Die KI sieht (mit deiner Erlaubnis) Dateien, Git-Diffs, Terminalausgabe und – über MCP – andere Werkzeuge. Du bleibst der Reviewer. Nichts mergen, das du nicht gelesen hast." },
    { type: "h2", id: "drei-modi", text: "Drei Arten zu arbeiten" },
    {
      type: "kvs",
      items: [
        { key: "Tab", value: "Graue Vorschläge beim Tippen. Gut für die nächste Zeile, gefährlich wenn du Enter drückst ohne zu lesen." },
        { key: "Inline (⌘K)", value: "Markiere Code, beschreibe die Änderung. Klein, lokal, übersichtlich." },
        { key: "Chat / Agent", value: "Aufgaben über Dateigrenzen. Der Agent plant, editiert, startet Commands. Du gibst Ziel und Stopp." },
      ],
    },
    { type: "h2", id: "erste-stunde", text: "Die erste Stunde" },
    {
      type: "steps",
      items: [
        { title: "Projekt öffnen, nicht nur eine Datei", body: "File → Open Folder auf den Ordner, der später Git-Root ist. Sonst sieht die KI den Wald nicht." },
        { title: "Modell wählen", body: "Alltag: ein schnelles. Harter Refactor: ein starkes (oft Claude oder ein denkendes Modell). Grok für Tempo und Alternativen." },
        { title: "Eine winzige Aufgabe", body: "„Erkläre src/main.ts in 8 Stichpunkten für Anfänger.“ Noch nichts ändern lassen." },
        { title: "Dann eine enge Änderung", body: "„Füge in README einen Abschnitt Installation hinzu. Sonst nichts.“ Diff lesen, akzeptieren oder ablehnen." },
        { title: "Rules anlegen", body: "Eine Datei mit Team-Regeln: Sprache der UI, keine neuen Libraries ohne Nachfrage, Tests Pflicht." },
      ],
    },
    {
      type: "example",
      title: "Guter Agent-Auftrag",
      prompt:
        "Ziel: Login-Formular validiert E-Mail.\nÄndere nur components/LoginForm.tsx und den bestehenden Test.\nKein neues UI-Framework.\nWenn der Test fehlt, sag Bescheid statt wild neue Dateien zu streuen.\nAm Ende: git diff --stat erklären.",
    },
    {
      type: "example",
      title: "Schlechter Agent-Auftrag",
      prompt: "Mach die App besser und moderner.",
      result: "Du bekommst Rewrite-Theater, neue Dependencies, kaputte Styles. Immer das gewünschte Ende beschreiben.",
    },
    { type: "h2", id: "rules", text: "Rules sind euer Hausgesetz" },
    { type: "p", text: "Rules (Cursor Rules / Projektregeln) werden in den Kontext gemischt. Kurz halten. Widersprüche vermeiden. Beispiele schlagen Verbote ohne Beispiel." },
    {
      type: "example",
      title: "Mini-Rules",
      code:
        "# UI\n- Deutsch, Du-Form.\n- Keine Inline-Imports.\n- Switch über Unions: default mit never.\n# Git\n- Keine Secrets committen.\n- Kleine Diffs, eine Absicht pro Commit.",
      language: "markdown",
    },
    { type: "h2", id: "mcp", text: "MCP in einem Satz" },
    { type: "p", text: "MCP (Model Context Protocol) hängt Werkzeuge an die KI: Docs, Issue-Tracker, Browser, interne APIs. Du installierst einen Server, Cursor bietet die Tools an, der Agent darf sie mit deiner Policy nutzen. Mehr im Kapitel MCP. Faustregel: nur Server, denen du vertraust – sie können Daten lesen." },
    { type: "h2", id: "review", text: "Review wie ein Erwachsener" },
    { type: "ol", items: [
      "Lies den Diff, nicht nur die Erfolgsmeldung.",
      "Starte die App oder die Tests selbst.",
      "Suche nach gelöschten Sicherheitschecks und neuen fetch()-Zielen.",
      "Committe selbst, mit einer Message, die du erklären kannst.",
    ]},
    {
      type: "callout",
      kind: "pitfall",
      title: "„Accept All“",
      text: "Sammel-Übernehmen ist bequem und die Quelle stiller Bugs. Lieber hunkweise. Tab-Vorschläge: Punkt, nicht Reflex.",
    },
    {
      type: "callout",
      kind: "try",
      title: "Zehn-Zeilen-Übung",
      text: "Lege eine Datei hello.ts an, die „Hallo {Name}“ baut. Lass den Agenten eine Funktion begruesse(name: string) extrahieren und einen Test schreiben. Lies den Diff laut.",
    },
  ],
};
