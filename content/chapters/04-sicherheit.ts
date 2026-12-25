import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "sicherheit",
  title: "Sicherheit & Grundlagen",
  subtitle: "Was du nie eintippst, wie Prüfung geht, und warum „freundlich“ nicht „vertrauenswürdig“ ist",
  section: "einstieg",
  order: 4,
  minutes: 16,
  tags: ["sicherheit", "datenschutz", "passwort", "halluzination", "urheberrecht", "kinder"],
  summary:
    "KI-Chats sind keine Beichte. Keine Passwörter, keine Krankenakten, keine Kundengeheimnisse in fremde Clouds. Prüfe Fakten. Bleib Mensch in der Verantwortung.",
  blocks: [
    { type: "figure", name: "safety", caption: "Die Faustregel: Wenn du es nicht auf eine Postkarte schreiben würdest, gehört es nicht in einen Cloud-Chat." },
    { type: "h2", id: "nie-teilen", text: "Das kommt nicht in den Chat" },
    { type: "ul", items: [
      "Passwörter, PINs, Wiederherstellungscodes, API-Keys (Keys gehören in die Umgebungsvariable, nie ins Promptfenster zum Spaß).",
      "Vollständige Ausweise, Kreditkarten, Steuer-IDs.",
      "Krankenakten, Therapienotizen, Schulnoten anderer.",
      "Quellcode oder Kundendaten, die unter NDA stehen – außer dein Arbeitgeber hat ein geprüftes Firmensystem.",
      "Intime Fotos oder Aufnahmen von Menschen ohne klare Erlaubnis – besonders nie von Minderjährigen.",
    ]},
    {
      type: "callout",
      kind: "warn",
      title: "Firmenchat ist nicht privat",
      text: "Viele Produkte trainieren nicht auf deinen Daten, wenn du das Abo und die Schalter so setzt – aber der Anbieter kann Logs für Missbrauch, Recht und Betrieb sehen. Lokal (Ollama) ist die Alternative, wenn der Rechner bei dir bleibt.",
    },
    { type: "h2", id: "pruefen", text: "Prüfen in drei Atemzügen" },
    {
      type: "steps",
      items: [
        { title: "Ist es nachprüfbar?", body: "Zahlen, Namen, Gesetze, Preise, medizinische Dosierung: zweite Quelle. Wikipedia, Behörde, Dokumentation, Originalpapier." },
        { title: "Kann ich es ausführen?", body: "Code: laufen lassen. Rezept: Zutaten gegenprüfen. Termin: Kalender, nicht dem Chat glauben." },
        { title: "Wer hat den Schaden?", body: "Wenn falsch gefährlich ist, darfst du die KI nur als Entwurf nutzen. Du unterschreibst." },
      ],
    },
    {
      type: "example",
      title: "Sichere Umformulierung",
      scene: "Du willst Hilfe bei einer Rechnung, ohne die Kundin zu doxxen.",
      prompt: "Schlecht: „Firma Müller GmbH, IBAN DE89…, offener Betrag 12.430,17 €, mahnen.“\nBesser: „Entwirf eine höfliche Zahlungserinnerung auf Deutsch, formell, 120 Wörter, Platzhalter {FIRMA} {BETRAG} {FRIST}.“",
      result: "Du bekommst den Text, setzt echte Daten lokal in Word oder deiner Software ein. Die KI sah nie die IBAN.",
    },
    { type: "h2", id: "kinder", text: "Mit Kindern" },
    { type: "p", text: "KI kann Hausaufgaben erklären – und sie komplett schreiben. Die kluge Regel: „Erklär mir den Weg, schreib nicht die Arbeit.“ Filter in Familien-Accounts helfen, ersetzen aber kein Mitlesen. Sag Kindern klar: Die Maschine kann Unsinn erzählen, und persönliche Fotos gehören nicht hinein." },
    { type: "h2", id: "urheber", text: "Urheberrecht, Schule, Job" },
    { type: "p", text: "Texte und Bilder aus KI können fremde Stile nachahmen. Für die Schule: nach den Regeln der Lehrkraft kennzeichnen. Für den Job: interne Richtlinien, Lizenzen der Modelle, und: du bleibst Autor der Abgabe. Musik, Logos, prominente Gesichter: besonders heikel." },
    { type: "h2", id: "jailbreak", text: "Jailbreaks und „umgeh mal die Regeln“" },
    { type: "p", text: "Leute versuchen, Sicherheitsfilter mit Rollenspielen zu knacken. Das ist weder clever noch ein Sport, den dieses Handbuch trainiert. Filter existieren, weil Modelle sonst Anleitungen zu Schaden liefern können. Wenn ein Modell ablehnt, formuliere die legale, harmlose Absicht klarer – oder akzeptiere die Grenze." },
    {
      type: "callout",
      kind: "tip",
      title: "Die 10-Sekunden-Regel",
      text: "Bevor du Senden drückst: Würde ich das in einem Café laut vorlesen, während Fremde zuhören? Nein? Nicht senden.",
    },
    {
      type: "callout",
      kind: "try",
      title: "Aufräumen",
      text: "Öffne die Chat-Historie deines meistgenutzten Produkts. Lösche Threads mit Adressen, Tokens oder Personendaten. Schalte Memory aus oder leere es, wenn du unsicher bist.",
    },
  ],
};
