import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "app-bauen",
  title: "App bauen mit KI",
  subtitle: "Von der Idee zur laufenden Website: Ziel, Gerüst, Iterationen, Review, Launch",
  section: "bauen",
  order: 16,
  minutes: 22,
  tags: ["app", "website", "next.js", "produkt", "mvp", "launch"],
  summary:
    "Mit KI baust du schneller, aber nicht ohne Plan. Ein Satz Ziel, ein schmaler erster Stand, dann Schleifen: UI, Daten, Härten, veröffentlichen.",
  blocks: [
    { type: "p", text: "Dieses Handbuch ist selbst das Ergebnis: eine echte Next.js-App, Kapitel als Daten, Suche, Hell/Dunkel. Der Weg ist übertragbar auf Vereinsseiten, Taschenrechner, interne Tools." },
    { type: "h2", id: "zielsatz", text: "Schritt 0: ein Satz, der lügt, wenn er zu lang ist" },
    {
      type: "example",
      title: "Zielsatz",
      prompt: "Schlecht: eine disruptive Plattform für content creators weltweit.\nGut: „Eltern können in 30 Sekunden sehen, ob der Sportplatz heute frei ist.“",
    },
    { type: "h2", id: "stack", text: "Einen langweiligen Stack wählen" },
    { type: "p", text: "Langweilig gewinnt. Next.js oder ähnlich fürs Web. SQLite/Postgres nur wenn Daten bleiben müssen. Auth nur wenn Menschen wirklich Konten brauchen. KI-APIs hinter den Server. Hosting, das einen Ordner baut und loslegt." },
    { type: "h2", id: "ablauf", text: "Der End-to-End-Ablauf" },
    {
      type: "steps",
      items: [
        { title: "Papier oder Notiz: 3 Screens", body: "Liste, Detail, eine Aktion. Mehr ist Version 2." },
        { title: "Repo + README", body: "Leeres Projekt, ein Satz Zweck, wie man npm run dev startet. GitHub-Repo privat, bis du öffentlich willst." },
        { title: "Gerüst ohne KI-Magie", body: "Eine Seite rendert feste Beispielinhalte. Wenn das nicht läuft, ist das Modell nicht das Problem." },
        { title: "KI für die langweilige Mitte", body: "In Cursor: „Baue die Liste laut README, keine neuen Libraries.“ Diff lesen." },
        { title: "Echte Daten oder bewusst Sample", body: "Wenn die API noch keinen Key hat: klar beschriftete Beispieldaten, nicht so tun als wäre es live." },
        { title: "Kanten", body: "Leer, Fehler, zu langer Text, Handybreite. Apple-HIG: Trefferflächen, Dark Mode." },
        { title: "Prüfen wie ein Mensch", body: "Klicken, nicht nur Screenshot. Suche, Navigation, Formular absenden." },
        { title: "Launch klein", body: "Build muss durchlaufen. Dann hosten. Feedback von einer Person, die nicht du bist." },
      ],
    },
    {
      type: "example",
      title: "Prompt an den Agenten, der nicht entgleist",
      prompt:
        "Kontext: Next.js App Router, TypeScript, kein Tailwind, CSS existiert in app/globals.css.\nAufgabe: Seite /termine mit einer Liste aus lib/events.ts.\nNicht: Auth, Datenbank, neue Dependencies, Umbenennen des ganzen Projekts.\nFertig wenn: npm run build grün und die Liste auf Mobile umbricht.",
    },
    { type: "h2", id: "ui", text: "UI mit HIG, nicht mit Zufall" },
    { type: "p", text: "Gib der KI das Kapitel Apple-Design als Maß. „Sieht modern aus“ ist kein Maß. „Grouped list, Large Title, System Blue, 44px Zeile“ ist eines. Lass Screenshots aus – beschreibe Widgets in Worten oder mit den SVG-Mustern dieses Handbuchs." },
    { type: "h2", id: "ki-in-der-app", text: "Wenn die App selbst KI enthält" },
    { type: "ol", items: [
      "Nutzertext nie ungefiltert in teure Modelle mit unbegrenzter Länge.",
      "Key serverseitig, Rate-Limit, klare Fehlermeldung auf Deutsch.",
      "Antworten als Entwurf kennzeichnen, wenn sie Fakten behaupten.",
      "Logs ohne Prompts, die Personendaten enthalten.",
    ]},
    {
      type: "callout",
      kind: "pitfall",
      title: "Feature-Lawine",
      text: "Agenten lieben, noch ein Dashboard, noch OAuth, noch Stripe anzubieten. Du sagst nein, bis der eine Satz Ziel wahr ist.",
    },
    {
      type: "callout",
      kind: "try",
      title: "90-Minuten-MVP",
      text: "Eine Seite, ein Formular „Frage“, eine API-Route die ohne Key einen Beispielwitz zurückgibt, ein Button. Das ist eine KI-App in klein. Danach Key binden, nicht vorher.",
    },
  ],
};
