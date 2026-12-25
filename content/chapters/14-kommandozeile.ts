import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "kommandozeile",
  title: "Kommandozeile",
  subtitle: "Die wenigen Befehle, mit denen Anfänger wirklich arbeiten – und nichts kaputtmachen",
  section: "code",
  order: 14,
  minutes: 16,
  tags: ["cli", "terminal", "bash", "zsh", "commands", "shell"],
  summary:
    "Das Terminal ist ein Textfenster zum Computer. Du sagst den Befehl, der Computer antwortet mit Text. Für KI-Arbeit reichen wenige Kommandos: Ordner, Git, Node, Ollama.",
  blocks: [
    { type: "p", text: "Die Kommandozeile ist kein Strafort. Sie ist präzise. Ein Button in einer App versteckt oft denselben Befehl. Wenn du die Wörter kannst, kannst du Fehler lesen, statt auf graue Spinner zu starren." },
    { type: "h2", id: "wo", text: "Wo das Terminal wohnt" },
    { type: "ul", items: [
      "macOS: Terminal.app oder iTerm. Shell oft zsh.",
      "Windows: Windows Terminal. WSL (Linux in Windows) ist für Entwicklung oft angenehmer als cmd.",
      "Linux: das, was schon da ist.",
      "Cursor: View → Terminal. Dasselbe Verzeichnis wie dein Projekt, das ist Gold.",
    ]},
    { type: "h2", id: "navigation", text: "Nicht verirren" },
    {
      type: "table",
      headers: ["Befehl", "Tut"],
      rows: [
        ["pwd", "Druckt den Ordner, in dem du stehst."],
        ["ls", "Listet Dateien. ls -la zeigt versteckte (Punkt-Dateien)."],
        ["cd ordner", "Geht hinein. cd .. eine Ebene hoch. cd ~ nach Hause."],
        ["clear", "Putzt die Ansicht, löscht nichts auf der Platte."],
        ["cat datei", "Zeigt Dateiinhalt. Für lange Dateien: less datei."],
        ["mkdir neu", "Neuer Ordner."],
        ["touch datei", "Leere Datei anlegen (Unix)."],
        ["code . / cursor .", "Editor in diesem Ordner öffnen, wenn eingerichtet."],
      ],
    },
    { type: "h2", id: "git-mini", text: "Git, die du wirklich brauchst" },
    {
      type: "example",
      title: "Status lesen vor jedem Commit",
      code:
        "git status\ngit diff\ngit add pfad/zur/datei\ngit commit -m \"Suche: Treffer highlighten\"\ngit log --oneline -5",
      language: "bash",
    },
    { type: "h2", id: "node", text: "Node-Alltag (dieses Handbuch)" },
    {
      type: "example",
      title: "Web-App starten",
      code:
        "node -v          # Version prüfen\nnpm install       # Abhängigkeiten aus package.json\nnpm run dev       # Entwicklungsserver\nnpm run build     # Produktionsbuild",
      language: "bash",
      caption: "Wenn „command not found: npm“ kommt, ist Node nicht installiert – nicht „das Projekt ist kaputt“.",
    },
    { type: "h2", id: "flags", text: "Flags, Pipes, Abbruch" },
    { type: "ul", items: [
      "Befehle haben Schalter: python3 -m http.server 8000. Das -m ist ein Flag.",
      "Strg+C bricht den laufenden Prozess ab (Dev-Server, Ollama-Log).",
      "Pfeil hoch holt den letzten Befehl.",
      "Tab vervollständigt Namen – weniger Tippfehler.",
      "A | B schickt die Ausgabe von A in B. Anfänger brauchen das selten.",
    ]},
    {
      type: "callout",
      kind: "warn",
      title: "Zerstörerische Klassiker",
      text: "rm -rf löscht ohne Papierkorb. sudo gibt Superkräfte. Niemals Befehle aus einem Chat einfügen, die du nicht Satz für Satz erklären kannst – besonders nicht mit curl | bash.",
    },
    { type: "h2", id: "lesen", text: "Fehlermeldungen lesen" },
    {
      type: "steps",
      items: [
        { title: "Die letzte Zeile zuerst", body: "Oft steht dort der eigentliche Fehler. Alles darüber ist Kette." },
        { title: "Permission denied", body: "Falscher Ordner, fehlende Rechte, oder Datei existiert nicht wo du denkst (pwd!)." },
        { title: "Port already in use", body: "Ein Server läuft schon. Alten Prozess beenden oder anderen Port nehmen." },
        { title: "In die KI mit Kontext", body: "Nicht nur „geht nicht“. Befehl + komplette Fehlermeldung + pwd + Node-Version." },
      ],
    },
    {
      type: "callout",
      kind: "try",
      title: "Fünf Minuten Turnhalle",
      text: "Öffne das Terminal, pwd, ls, cd in diesen Leitfaden, npm run dev (wenn installiert). Dann Strg+C. Du hast den Kreis berührt, den Profis hundertmal am Tag drehen.",
    },
  ],
};
