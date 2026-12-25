import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "apis",
  title: "APIs",
  subtitle: "Was eine Schnittstelle ist, wie Keys leben, und wie du ein Modell in eine App hängst",
  section: "bauen",
  order: 15,
  minutes: 20,
  tags: ["api", "key", "rest", "fetch", "json", "openai", "anthropic", "sdk"],
  summary:
    "Eine API ist eine Speisekarte für Programme: du bestellst mit HTTP, bekommst JSON. Der Key ist die Rechnungskarte – geheim, serverseitig, rotierbar.",
  blocks: [
    { type: "p", text: "Wenn die Chat-Website der Gastraum ist, ist die API die Küchenklappe. Deine App schickt eine Bestellung (JSON) und bekommt eine Antwort. So baust du eigene Oberflächen, Bots, und Automatisierung, ohne dass Menschen im Chat copy-pasten." },
    { type: "figure", name: "api-keys", caption: "Die App spricht mit dem Modell nur über den Key. Der Key bleibt auf dem Server, nicht im Browser-Bundle." },
    { type: "h2", id: "http", text: "HTTP in einem Bild" },
    {
      type: "kvs",
      items: [
        { key: "URL", value: "Die Adresse, z. B. https://api.example.com/v1/messages" },
        { key: "Methode", value: "GET lesen, POST erzeugen, DELETE löschen. KI-Chats sind fast immer POST." },
        { key: "Header", value: "Metadaten: Authorization: Bearer …, Content-Type: application/json" },
        { key: "Body", value: "Die Bestellung selbst, JSON." },
        { key: "Status", value: "200 ok, 401 Key falsch, 429 zu viele Anfragen, 500 Server stolpert." },
      ],
    },
    { type: "h2", id: "keys", text: "Keys: die Hausordnung" },
    {
      type: "steps",
      items: [
        { title: "Im Anbieter-Dashboard erzeugen", body: "OpenAI, Anthropic, Google AI Studio, xAI – jeweils ein Key-Screen. Einmal anzeigen, sicher ablegen." },
        { title: "Als Umgebungsvariable", body: "ANTHROPIC_API_KEY=… im Hosting-Secret, nicht in der Datei, die nach GitHub geht." },
        { title: "Nur Server", body: "Next.js: Route Handler oder Server Action. Nie NEXT_PUBLIC_ für Geheimnisse (das landet im Browser)." },
        { title: "Rechte eng", body: "Wenn der Anbieter Scopes kennt: nur das Nötige. Billing-Alerts an." },
        { title: "Rotieren", body: "Leck? Alten Key sofort löschen, neuen erzeugen, Apps umstellen." },
      ],
    },
    { type: "h2", id: "beispiel-route", text: "Copy-Paste: Mini-Route in Next.js" },
    {
      type: "example",
      title: "app/api/ask/route.ts – der Browser sieht den Key nie",
      code:
        `import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { prompt } = (await req.json()) as { prompt?: string };
  if (!prompt || prompt.length > 4000) {
    return NextResponse.json({ error: "Ungültige Anfrage" }, { status: 400 });
  }
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return NextResponse.json({
      text: "Beispielantwort (kein Key gesetzt): " + prompt.slice(0, 80),
      sample: true,
    });
  }
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-5",
      max_tokens: 400,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await res.json();
  const text = data?.content?.[0]?.text ?? "Keine Antwort";
  return NextResponse.json({ text });
}`,
      language: "ts",
      caption: "Modellnamen ändern sich. Nimm den aktuellen aus der Doku des Anbieters. Ohne Key liefert diese Route bewusst Beispieldaten – gut für lokale Demos.",
    },
    {
      type: "example",
      title: "Der Browser ruft nur deine Route",
      code:
        `const res = await fetch("/api/ask", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ prompt: "Erkläre Git in einem Satz." }),
});
const data = await res.json();
console.log(data.text);`,
      language: "ts",
    },
    { type: "h2", id: "openai-kompatibel", text: "Viele APIs sehen ähnlich aus" },
    { type: "p", text: "OpenAI hat ein Chat-Completions- bzw. Responses-Schema populär gemacht. Groq, Fireworks, manche lokale Server (Ollama mit OpenAI-kompatiblem Endpunkt) sprechen ähnlich. Dann wechselst du BASE_URL und Key, nicht deine ganze App." },
    {
      type: "example",
      title: "Ollama lokal, OpenAI-Form",
      code:
        `const res = await fetch("http://127.0.0.1:11434/v1/chat/completions", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({
    model: "llama3.2",
    messages: [{ role: "user", content: "Sag hallo auf Schwäbisch." }],
  }),
});`,
      language: "ts",
      caption: "Kein Cloud-Key. Dafür muss Ollama auf der Maschine laufen. Siehe Kapitel Lokale KIs.",
    },
    {
      type: "callout",
      kind: "pitfall",
      title: "Key im Frontend",
      text: "Alles, was mit NEXT_PUBLIC_ oder VITE_ beginnt, sieht jede Besucherin im Seitenquelltext. Billing-Schrecken folgen innerhalb von Stunden, sobald Bots den Key finden.",
    },
    {
      type: "callout",
      kind: "try",
      title: "Ohne echten Key üben",
      text: "Bau die Route so, dass ohne Umgebungsvariable ein klarer Beispieltext kommt. Erst wenn du hostest, bindest du das Secret. So lernst du den Fluss, ohne eine Rechnung zu öffnen.",
    },
  ],
};
