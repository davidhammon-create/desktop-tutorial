import type { Chapter } from "@/lib/types";

export const chapter: Chapter = {
  slug: "mcp",
  title: "MCP & Tools",
  subtitle: "Model Context Protocol: so bekommt die KI Hände in Docs, Issues und Browser",
  section: "profi",
  order: 21,
  minutes: 14,
  tags: ["mcp", "tools", "cursor", "claude", "protokoll"],
  summary:
    "MCP ist eine Steckdosen-Norm: ein Server bietet Tools und Ressourcen an, ein Client (Cursor, Claude Desktop, …) lässt das Modell sie aufrufen. Vertrauen und Rechte sind die eigentliche Arbeit.",
  blocks: [
    { type: "p", text: "Ohne Tools kann ein Modell nur reden. Mit Tools darf es „lies Datei“, „öffne Issue“, „suche in Docs“. MCP standardisiert, wie diese Werkzeuge beschrieben und aufgerufen werden, damit nicht jede App ihr eigenes Plugin-Chaos pflegt." },
    { type: "h2", id: "teile", text: "Die drei Teile" },
    {
      type: "kvs",
      items: [
        { key: "Host / Client", value: "Cursor, Claude Desktop, eure App – dort wohnt das Modell." },
        { key: "Server", value: "Ein kleines Programm, das Tools anbietet (Filesystem, GitHub, interne API)." },
        { key: "Tool-Call", value: "Das Modell sagt: rufe search_docs(query=…) auf. Der Host führt aus und gibt Text zurück." },
      ],
    },
    { type: "h2", id: "alltag-cursor", text: "Alltag in Cursor" },
    {
      type: "steps",
      items: [
        { title: "Nur bekannte Server", body: "Offizielle oder selbst gelesene. Ein MCP-Server ist Code mit Zugriff – kein niedliches Icon." },
        { title: "Wenig ist mehr", body: "Drei Tools, die du erklären kannst, schlagen dreißig, die das Modell verwirren." },
        { title: "In Rules erwähnen", body: "„Nutze den Docs-Server bevor du APIs erfindest.“ Sonst halluziniert es weiter." },
        { title: "Logs lesen", body: "Welche Tools flogen? Mit welchen Argumenten? Das ist euer Audit." },
      ],
    },
    {
      type: "example",
      title: "Was ein Tool für das Modell aussieht",
      code:
        `{
  "name": "list_issues",
  "description": "Listet offene GitHub-Issues des aktuellen Repos",
  "input": { "label": "optionaler Label-Filter" }
}`,
      language: "json",
      caption: "Gute descriptions sind Prompts. Schlechte („tut stuff“) führen zu falschen Aufrufen.",
    },
    {
      type: "callout",
      kind: "warn",
      title: "Filesystem-Server",
      text: "Ein Server, der beliebige Pfade liest, kann mehr sehen als das Git-Repo. Arbeitsverzeichnis begrenzen. Secrets liegen oft eine Ebene höher – genau dort darf er nicht stöbern.",
    },
    { type: "h2", id: "selbst", text: "Wann du selbst einen Server baust" },
    { type: "p", text: "Wenn euer Wissen in einem Wiki, einem internen HTTP-Dienst oder einer Maschinen-API lebt, die kein Chat kennt. Dann ist MCP die Brücke. Wenn copy-paste aus der Doku reicht, brauchst du keinen Server." },
    {
      type: "callout",
      kind: "try",
      title: "Inventur",
      text: "Liste auf Papier: welche drei Fragen stellst du der KI ständig, die sie mit einem Tool besser beantworten würde? (z. B. „Was steht in Issue 12?“) Das ist deine MCP-Backlog, nicht „alle APIs der Firma anschließen“.",
    },
  ],
};
