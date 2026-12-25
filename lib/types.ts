export type SectionId =
  | "einstieg"
  | "prompten"
  | "werkzeuge"
  | "design"
  | "code"
  | "bauen"
  | "medien"
  | "profi"
  | "nachschlagen";

export type CalloutKind = "tip" | "warn" | "info" | "pitfall" | "try";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; id: string; text: string }
  | { type: "steps"; items: { title: string; body: string }[] }
  | {
      type: "example";
      title: string;
      scene?: string;
      prompt?: string;
      result?: string;
      code?: string;
      language?: string;
      caption?: string;
    }
  | { type: "callout"; kind: CalloutKind; title: string; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "figure"; name: string; caption: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "kvs"; items: { key: string; value: string }[] };

export type Chapter = {
  slug: string;
  title: string;
  subtitle: string;
  section: SectionId;
  order: number;
  minutes: number;
  tags: string[];
  summary: string;
  blocks: Block[];
};

export const SECTIONS: { id: SectionId; title: string }[] = [
  { id: "einstieg", title: "Einstieg" },
  { id: "prompten", title: "Denken & Prompten" },
  { id: "werkzeuge", title: "Die großen Werkzeuge" },
  { id: "design", title: "Apple-Design" },
  { id: "code", title: "Code & GitHub" },
  { id: "bauen", title: "Bauen" },
  { id: "medien", title: "Bilder, Video, Stimme" },
  { id: "profi", title: "Profi-Werkzeuge" },
  { id: "nachschlagen", title: "Nachschlagen" },
];
