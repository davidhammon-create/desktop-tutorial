import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "medien",
  title: "Bilder, Video, Stimmen",
  subtitle: "Generieren mit Prompt-Handwerk, Werkzeugkarte, Recht und Nachbearbeitung",
  section: "medien",
  order: 19,
  minutes: 18,
  tags: ["bild", "video", "stimme", "tts", "whisper", "flux", "imagen", "veo", "elevenlabs"],
  summary:
    "Medien-KI ist Prompting plus Auswahl des richtigen Modells. Bilder wollen sichtbare Details, Video Tempo und Kontinuität, Stimme Skript und Aussprache. Urheber und Gesichter bleiben heikel.",
  blocks: [
    { type: "figure", name: "media-studio", caption: "Drei Ateliers, eine Regel: beschreiben, was man sehen oder hören soll – und was nicht." },
    { type: "h2", id: "bilder", text: "Bilder" },
    { type: "p", text: "Werkzeuge wechseln (Flux, Imagen, DALL·E, Midjourney, Ideogram, Gemini, Grok). Das Prompt-Muster bleibt:" },
    {
      type: "example",
      title: "Bild-Prompt mit Kanten",
      prompt:
        "Flaches Vektor-Icon, Taschenlampe als einfache geometrische Form, zwei Farben (System Blue und Weiß), viel Weißraum, kein Text, kein Fotorealismus, kein 3D-Glanz, zentriert, App-Icon-tauglich.",
    },
    {
      type: "steps",
      items: [
        { title: "Subjekt zuerst", body: "Wer oder was, wie viele, welche Handlung." },
        { title: "Kamera und Licht", body: "Front, 35mm, weiches Nordfenster, oder: flaches Icon-Licht ohne Schatten." },
        { title: "Material und Stil", body: "Aquarell, Linolschnitt, HIG-Widget, Pixelart. Ein Stil, nicht fünf." },
        { title: "Negative", body: "Kein Wasserzeichen, keine Extra-Finger, kein lesbarer Fake-Text, wenn du Text sowieso in Figma setzt." },
        { title: "Iterieren in klein", body: "Eine Variable ändern (nur Licht, nur Blickwinkel), sonst weißt du nicht, was half." },
      ],
    },
    { type: "h2", id: "video", text: "Video" },
    { type: "p", text: "Veo, Sora, Runway, Kling und Verwandte erzeugen kurze Clips. Sie sind gut für Mood, schlecht für präzise Markenfilme mit 40 Cuts. Halte Clips kurz, beschreibe Bewegung („Kamera fährt langsam vor, Person geht nicht aus dem Bild“), und plane Nacharbeit in einem echten Schnittprogramm." },
    {
      type: "callout",
      kind: "info",
      title: "Kontinuität",
      text: "Gesichter und Schrift springen. Für Serien: ein Standbild als Referenz, gleiche Prompt-Vorspanne, oder erst gar keine wiederkehrenden Charaktere versprechen.",
    },
    { type: "h2", id: "stimme", text: "Stimmen und Transkripte" },
    {
      type: "table",
      headers: ["Richtung", "Typisches Werkzeug", "Tipp"],
      rows: [
        ["Text → Stimme (TTS)", "ElevenLabs, OpenAI TTS, Systemstimmen", "Satzzeichen steuern Pausen. Namen phonetisch schreiben."],
        ["Stimme → Text (STT)", "Whisper und Cloud-Transkripte", "Gute Aufnahme schlägt jedes Modell. Ein Sprecher, wenig Hall."],
        ["Stimme klonen", "Anbieter mit Voice-Clone", "Nur mit klarer Erlaubnis. Nie fremde Stimmen für Betrug oder Scherze über Menschen."],
      ],
    },
    {
      type: "example",
      title: "TTS-Skript",
      prompt:
        "Sprache: de-DE, ruhig, nicht werblich.\nText: „Kapitel fertig. Als Nächstes: lokale Modelle. Nimm Wasser, das dauert beim ersten Download.“\nBetonung: Pause nach fertig.",
    },
    { type: "h2", id: "recht", text: "Recht und Anstand" },
    { type: "ul", items: [
      "Prominente Gesichter und Markenlogos: meist Ärger.",
      "Schul- und Jobabgaben: kennzeichnen, wenn verlangt.",
      "Trainingsdaten: du siehst sie nicht. Deshalb Stile nicht 1:1 „im Stil von lebender Künstlerin X“ verkaufen.",
      "Musikgenerierung: extra Lizenzthema, nicht nebenbei in den Podcast mischen und so tun als wäre es GEMA-frei.",
    ]},
    {
      type: "callout",
      kind: "try",
      title: "Ein Icon, das du wirklich nutzt",
      text: "Generiere ein schlichtes Icon für „Suche“ im HIG-Stil, nimm es nicht roh: nachzeichnen in einem Vektor-Tool oder als SVG selbst nachbauen (wie in diesem Leitfaden). Generieren ist der Entwurf, Schiffen ist Handwerk.",
    },
  ],
};
