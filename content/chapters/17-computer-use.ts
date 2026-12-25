import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "computer-use",
  title: "Computer Use",
  subtitle: "KI, die klickt, tippt und den Browser bedient – Chancen, Grenzen, Sicherheit",
  section: "bauen",
  order: 17,
  minutes: 16,
  tags: ["computer use", "browser", "agent", "claude", "operator", "desktop"],
  summary:
    "Computer Use heißt: das Modell sieht Bildschirm oder DOM und führt Maus, Tastatur, Navigation aus. Mächtig für repetitive Klickarbeit, riskant bei Logins, Zahlungen und unklaren Zielen.",
  blocks: [
    { type: "p", text: "Normale Chats bekommen Text. Computer-Use-Systeme bekommen zusätzlich eine Fläche: Screenshot, Browser-Tab, manchmal ein ganzer Desktop. Sie planen: „Da ist ein Button Anmelden, ich klicke, dann tippe ich nicht dein Passwort, wenn du es nicht erlaubt hast.“" },
    { type: "figure", name: "computer-use", caption: "Die KI sitzt nicht im Chat, sondern vor einer Bühne aus Fenstern." },
    { type: "h2", id: "wo", text: "Wo das heute vorkommt" },
    { type: "ul", items: [
      "Claude Computer Use / Computer-Nutzung in unterstützten Labs und Cloud-Desktops.",
      "Browser-Agenten (Produkte wechseln Namen): ein Tab, den das Modell steuert.",
      "Cursor- und IDE-Agenten, die das Terminal und manchmal Vorschauen bedienen – nah dran, technisch oft Tool-Calls statt Pixel-Klicks.",
      "Mobile „App steuern“-Experimente: noch unruhiger, weil UIs sich ständig ändern.",
    ]},
    { type: "h2", id: "gut", text: "Wofür es sich lohnt" },
    {
      type: "table",
      headers: ["Aufgabe", "Warum Agent", "Mensch bleibt"],
      rows: [
        ["Formulare aus einer Tabelle in ein altes Webportal tippen", "langweilig, klar, wiederholbar", "Zugangsdaten, Captchas, Freigabe"],
        ["Eine öffentliche Doku durchklicken und zitieren", "Navigation + Exzerpt", "Lizenz, Wahrheit"],
        ["Screenshot-Test: „ist der Button sichtbar?“", "sehen + berichten", "Design-Urteil"],
        ["Überweisungen, Bewerbungen, Kündigungen", "meist nein", "immer du"],
      ],
    },
    { type: "h2", id: "auftrag", text: "Aufträge, die nicht entgleisen" },
    {
      type: "example",
      title: "Enger Computer-Use-Prompt",
      prompt:
        "Umgebung: nur der geöffnete Tab example.com/jobs.\nZiel: Liste die ersten 10 Jobtitel plus Ort in einer Tabelle.\nNicht: einloggen, keine Bewerbung, keine Mails, nicht auf andere Domains.\nWenn ein Cookie-Banner kommt: nur „Ablehnen“ oder „Nur notwendige“.\nStopp und frage, wenn ein Login-Screen erscheint.",
    },
    {
      type: "steps",
      items: [
        { title: "Sandkasten", body: "Eigener Browser-Profil / Cloud-Desktop ohne Online-Banking, ohne offenen Passwortmanager-Auto-Fill." },
        { title: "Domain-Whitelist", body: "Wenn das Produkt es kann: nur diese Hosts. Sonst im Prompt hart verbieten." },
        { title: "Schritt-Logs lesen", body: "Gute Systeme zeigen „klicke x, tippe y“. Das ist dein Review, nicht Beiwerk." },
        { title: "Timeouts", body: "Lieber nach 20 Schritten stoppen als 200 Klicks in ein falsches Formular." },
      ],
    },
    {
      type: "callout",
      kind: "warn",
      title: "Logins sind Gift",
      text: "Gib einem Agenten keine Session, die dein Leben ist. Extra-Account, extra-Profil. 2FA-Codes nicht in den Chat. Zahlungen: Mensch.",
    },
    { type: "h2", id: "warum-es-bricht", text: "Warum es oft bricht" },
    { type: "p", text: "UIs ändern Klassen namen, Buttons rutschen, Captchas existieren gegen genau diese Automatisierung. Pixel-Agenten sind langsamer und teurer als APIs. Wenn es eine API oder CSV-Export gibt, nimm die – Computer Use ist der Plan B für Software ohne Klappe." },
    {
      type: "callout",
      kind: "try",
      title: "Ohne Risiko üben",
      text: "Nimm eine öffentliche Wikipedia-Seite. Auftrag: „Öffne den Abschnitt Geschichte, kopiere die erste Überschrift, sonst nichts.“ Wenn dein Werkzeug das zuverlässig kann, verstehst du den Loop. Danach aufhören, nicht „und jetzt mein Online-Banking“.",
    },
  ],
};
