import type { Block, Chapter } from "@/lib/types";

function fold(value: string): string {
  return value
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function tokens(value: string): string[] {
  return fold(value).split(" ").filter((t) => t.length > 1);
}

function wordsOf(hay: string): string[] {
  return hay.split(" ").filter(Boolean);
}

function hasPhrase(hay: string, phrase: string): boolean {
  if (!phrase) return false;
  if (phrase.includes(" ")) return hay.includes(phrase);
  return wordsOf(hay).some((word) => word === phrase || (phrase.length >= 4 && word.startsWith(phrase)));
}

function hasToken(hay: string, token: string): boolean {
  return wordsOf(hay).some((word) => word === token || (token.length >= 4 && word.startsWith(token)));
}

function blockText(block: Block): string {
  switch (block.type) {
    case "p":
    case "h2":
    case "h3":
    case "quote":
      return block.text;
    case "steps":
      return block.items.map((item) => `${item.title} ${item.body}`).join(" ");
    case "example":
      return [block.title, block.scene, block.prompt, block.result, block.code, block.caption]
        .filter(Boolean)
        .join(" ");
    case "callout":
      return `${block.title} ${block.text}`;
    case "ul":
    case "ol":
      return block.items.join(" ");
    case "table":
      return `${block.headers.join(" ")} ${block.rows.flat().join(" ")}`;
    case "figure":
      return `${block.name} ${block.caption}`;
    case "kvs":
      return block.items.map((item) => `${item.key} ${item.value}`).join(" ");
    default: {
      const _never: never = block;
      return _never;
    }
  }
}

export function chapterPlainText(chapter: Chapter): string {
  return [
    chapter.title,
    chapter.subtitle,
    chapter.summary,
    chapter.tags.join(" "),
    ...chapter.blocks.map(blockText),
  ].join(" ");
}

export type SearchHit = {
  slug: string;
  title: string;
  subtitle: string;
  section: Chapter["section"];
  snippet: string;
  score: number;
};

function snippetAround(haystack: string, query: string): string {
  const foldedHay = fold(haystack);
  const foldedQuery = fold(query);
  const idx = foldedHay.indexOf(foldedQuery);
  if (idx < 0) {
    return haystack.slice(0, 160).trim() + (haystack.length > 160 ? "…" : "");
  }
  const ratio = haystack.length / Math.max(foldedHay.length, 1);
  const start = Math.max(0, Math.floor(idx * ratio) - 70);
  const end = Math.min(haystack.length, start + 220);
  const slice = haystack.slice(start, end).trim();
  return `${start > 0 ? "…" : ""}${slice}${end < haystack.length ? "…" : ""}`;
}

const ALIASES: Record<string, string> = {
  pr: "pull request github",
  mrs: "merge request",
  "merge request": "pull request gitlab",
  llm: "sprachmodell modell",
  key: "api-key schluessel",
  "api key": "api-key",
};

function expandQuery(raw: string): string {
  const folded = fold(raw);
  const alias = ALIASES[folded];
  return alias ? `${raw} ${alias}` : raw;
}

export function searchChapters(chapters: Chapter[], query: string, limit = 24): SearchHit[] {
  const q = query.trim();
  if (q.length < 2) return [];
  const expanded = expandQuery(q);
  const qTokens = tokens(expanded);
  const phrase = fold(q);

  const hits: SearchHit[] = [];
  for (const chapter of chapters) {
    const titleFold = fold(chapter.title);
    const tagFold = fold(chapter.tags.join(" "));
    const body = chapterPlainText(chapter);
    const bodyFold = fold(body);

    let score = 0;
    if (titleFold === phrase) score += 100;
    if (hasPhrase(titleFold, phrase)) score += 48;
    if (hasPhrase(tagFold, phrase)) score += 22;
    if (hasPhrase(bodyFold, phrase)) score += 16;

    let tokenHits = 0;
    for (const token of qTokens) {
      if (hasToken(titleFold, token)) {
        score += 12;
        tokenHits += 1;
      } else if (hasToken(tagFold, token)) {
        score += 7;
        tokenHits += 1;
      } else if (hasToken(bodyFold, token)) {
        score += 3;
        tokenHits += 1;
      }
    }
    if (qTokens.length > 1 && tokenHits === qTokens.length) score += 10;
    if (score <= 0) continue;

    hits.push({
      slug: chapter.slug,
      title: chapter.title,
      subtitle: chapter.subtitle,
      section: chapter.section,
      snippet: snippetAround(chapter.summary + " " + body, q),
      score,
    });
  }

  return hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, "de")).slice(0, limit);
}
