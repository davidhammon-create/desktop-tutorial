import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "claude",
  title: "Claude",
  subtitle: "Anthropic: lange Texte, Artifacts, Projekte, Claude Code, Computer Use",
  section: "werkzeuge",
  order: 8,
  minutes: 16,
  tags: ["claude", "anthropic", "artifacts", "projects", "claude code", "computer use"],
  summary:
    "Claude ist das Modell und Produkt von Anthropic. Stärken: lange Kontexte, ruhiger Ton, Artifacts, Projekte, und in der Entwicklerwelt Claude Code plus Computer Use.",
  blocks: [
    { type: "p", text: "Claude trifftst du als claude.ai, in der API, in Claude Code im Terminal, und oft als Modell in Cursor. Die Modellfamilie hat in der Praxis drei Temperamente: Haiku (schnell, günstig), Sonnet (Alltag, Coding), Opus (schwer, teuer, gründlich). Namen und Stufen ändern sich – die Idee bleibt." },
    { type: "h2", id: "produkt", text: "Was das Produkt extra mitbringt" },
    { type: "ul", items: [
      "Artifacts: eine Seitenfläche für Texte, HTML, kleine Apps, die du iterierst, ohne den Chat zu zerstören.",
      "Projekte: ein Ordner mit Wissen (PDFs, Notizen) plus Anweisungen, der in jedem Thread dieses Projekts gilt.",
      "Stile: wie Claude klingen soll.",
      "Computer Use (in unterstützten Oberflächen): Claude klickt und tippt in einer Desktop-/Browser-Umgebung – Details im Kapitel Computer Use.",
      "Claude Code: ein Agent im Terminal, der dein Repo liest und patches.",
    ]},
    { type: "h2", id: "alltag", text: "Alltag auf claude.ai" },
    {
      type: "steps",
      items: [
        { title: "Projekt anlegen, nicht nur Chat", body: "Für alles, das länger als einen Abend lebt: „Hausboot-Buch“, „Vereinsstatuten“, „App XY“. Lade nur unbedenkliche Dateien hoch." },
        { title: "Anweisungen oben festnageln", body: "Sprache, Tabus, Zielleser, Zitierregeln. Das spart 20 Erinnerungen." },
        { title: "Große Arbeit ins Artifact", body: "„Schreib das Kapitel als Artifact, ich kommentiere Absätze.“ So bleibt der Chat die Regie, das Dokument die Bühne." },
        { title: "Modell wechseln wenn’s hakt", body: "Kleinkram: schnelles Modell. Verträge, Architektur, widersprüchliche Quellen: das stärkere." },
      ],
    },
    {
      type: "example",
      title: "Projekt-Anweisung",
      prompt:
        "Du redigierst meine Vereinssatzung.\nBehalte Rechtschreibung DE-DE.\nMarkiere juristische Unsicherheiten mit [RECHT], erfinde keine Paragraphen.\nÄnderungen als Liste: alt → neu, plus eine Begründung in einem Satz.",
    },
    { type: "h2", id: "code", text: "Claude für Code" },
    { type: "p", text: "In Cursor wählst du Claude oft für Refactors und Reviews. In Claude Code startest du im Projektordner einen Agenten, der Dateien selbst öffnet. Sag immer das Ziel des Tests, nicht nur „fix it“. Claude folgt Anweisungen sehr wörtlich – das ist eine Stärke, wenn deine Rules klar sind, und eine Falle, wenn sie widersprüchlich sind." },
    {
      type: "example",
      title: "Wörtlich ist gut",
      prompt: "Ändere nur src/tax.ts. Keine neuen Dependencies. Wenn der Test test/tax.test.ts rot bleibt, stoppe und erkläre. Schreib keine Readme.",
      result: "Du bekommst einen engen Diff statt eines Framework-Wechsels „weil modern“.",
    },
    {
      type: "callout",
      kind: "tip",
      title: "Lange PDFs",
      text: "Claude ist oft die beste Wahl, wenn du sagst: „Hier sind 80 Seiten, ziehe alle Fristen und Beträge in eine Tabelle.“ Trotzdem: Tabelle stichprobenartig gegen das PDF halten.",
    },
    {
      type: "callout",
      kind: "try",
      title: "Ein Artifact, das nützt",
      text: "„Baue ein einseitiges HTML-Spickzettel zu Kommaregeln, Apple-HIG-Typo (große Titel, viel Luft), als Artifact. Ich will es ausdrucken.“ Dann: „Mach die Beispiele alltagsnah, keine Grammatik-Fachwörter ohne Erklärung.“",
    },
  ],
};
