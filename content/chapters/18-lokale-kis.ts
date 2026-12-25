import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "lokale-kis",
  title: "Lokale KIs",
  subtitle: "Von null: Ollama und Verwandte installieren, Modelle holen, Grenzen kennen",
  section: "profi",
  order: 18,
  minutes: 20,
  tags: ["ollama", "lokal", "llama", "lm studio", "gguf", "datenschutz", "gpu"],
  summary:
    "Lokale Modelle laufen auf deinem Rechner. Kein Cloud-Key, Daten bleiben da. Dafür: Installation, Speicher, schwächere Modelle, keine magischen Agenten out of the box.",
  blocks: [
    { type: "p", text: "Cloud-KI ist ein Restaurant. Lokal kochen ist die eigene Küche: mehr Kontrolle, mehr Abwasch. Ollama ist der einfachste Einstieg: ein Programm, das Modelle herunterlädt und über einen lokalen Port spricht." },
    { type: "figure", name: "local-ai", caption: "Links bleibt der Text auf der Platte. Rechts verlässt er dich in eine Cloud." },
    { type: "h2", id: "was-du-brauchst", text: "Was der Rechner können muss" },
    {
      type: "table",
      headers: ["Hardware", "Realistisch"],
      rows: [
        ["8 GB RAM", "Nur winzige Modelle, oft frustrierend"],
        ["16 GB RAM", "Kleine 3B–8B-Modelle, Chat ok, kein Wunder"],
        ["32 GB+ oder starke GPU", "Größere 13B–70B-Quantisierungen, angenehmer"],
        ["Apple Silicon", "Oft erstaunlich gut, weil Unified Memory"],
      ],
    },
    { type: "p", text: "Quantisierung (Q4, Q5, Q8) drückt das Modell kleiner, mit Qualitätsverlust. GGUF ist ein gängiges Dateiformat. Du musst das nicht auswendig können – merke: kleinere Zahl bei Q oft = kleiner, dümmer, schneller." },
    { type: "h2", id: "ollama", text: "Ollama von null" },
    {
      type: "steps",
      items: [
        { title: "Installieren", body: "Von der offiziellen Ollama-Website für macOS, Windows oder Linux. Keine dubiosen Spiegel." },
        { title: "Im Terminal prüfen", body: "ollama --version. Wenn „command not found“, PATH oder App neu starten." },
        { title: "Ein kleines Modell holen", body: "ollama pull llama3.2 – das lädt Gewichte. Erstes Mal dauert, Netz schonen." },
        { title: "Chatten", body: "ollama run llama3.2 und einfach tippen. /bye beendet." },
        { title: "API lokal", body: "Der Server lauscht auf 11434. Siehe Kapitel APIs für fetch auf 127.0.0.1." },
      ],
    },
    {
      type: "example",
      title: "Drei Befehle, die reichen",
      code:
        "ollama pull llama3.2\nollama run llama3.2\nollama list",
      language: "bash",
      caption: "list zeigt, was auf der Platte liegt und Speicher frisst.",
    },
    { type: "h2", id: "verwandt", text: "Verwandte Wege" },
    { type: "ul", items: [
      "LM Studio: App mit Maus, Modellkatalog, lokalem Server. Gut, wenn Terminal Angst macht.",
      "llama.cpp / Jan / GPT4All: andere Runner, gleiche Idee.",
      "Hugging Face: Ort vieler Gewichte. Nur Quellen trauen, Lizenzen lesen (manche Gewichte sind nicht frei für alles).",
      "Apple MLX / Windows DirectML: native Beschleunigung, etwas mehr Tüftelei.",
    ]},
    { type: "h2", id: "grenzen", text: "Grenzen, ehrlich" },
    { type: "ul", items: [
      "Kein volles Claude-Opus auf einem Schul-Laptop.",
      "Werkzeuge, Computer Use, riesige Kontexte: Cloud bleibt vorn.",
      "Du bist Admin: Updates, Platte voll, GPU-Treiber.",
      "„Lokal“ ist nur lokal, wenn nichts parallel in die Cloud telefoniert (manche GUIs tun das für Telemetrie – prüfen).",
    ]},
    {
      type: "example",
      title: "Modelfile: eigener Systemprompt",
      code:
        "FROM llama3.2\nSYSTEM Du bist ein geduldiger Deutschlehrer. Kurze Sätze. Korrigiere, erkläre, beschäme niemanden.",
      language: "text",
      caption: "ollama create lehrer -f Modelfile danach ollama run lehrer",
    },
    {
      type: "callout",
      kind: "tip",
      title: "Wann lokal Pflicht ist",
      text: "Tagebuch, Kindertexte, interne Protokolle, alles was nicht auf einer Postkarte stünde. Cloud-Modelle sind oft schlauer – lokale sind dichter an deiner Tür.",
    },
    {
      type: "callout",
      kind: "try",
      title: "Blindverkostung",
      text: "Dieselbe Frage an Ollama und an ein Cloud-Modell: „Erkläre einen Lock in Git in 5 Sätzen.“ Notiere, wo das lokale Modell halluziniert. Das kalibriert Erwartungen.",
    },
  ],
};
