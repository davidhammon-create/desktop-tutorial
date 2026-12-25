import type { Chapter } from "@/lib/types";
import { chapter as c01 } from "@/content/chapters/01-willkommen";
import { chapter as c02 } from "@/content/chapters/02-was-ist-ki";
import { chapter as c03 } from "@/content/chapters/03-modelle-produkte";
import { chapter as c04 } from "@/content/chapters/04-sicherheit";
import { chapter as c05 } from "@/content/chapters/05-tokens-kontext";
import { chapter as c06 } from "@/content/chapters/06-prompten";
import { chapter as c07 } from "@/content/chapters/07-chatgpt";
import { chapter as c08 } from "@/content/chapters/08-claude";
import { chapter as c09 } from "@/content/chapters/09-gemini";
import { chapter as c10 } from "@/content/chapters/10-grok";
import { chapter as c11 } from "@/content/chapters/11-cursor";
import { chapter as c12 } from "@/content/chapters/12-apple-design";
import { chapter as c13 } from "@/content/chapters/13-github";
import { chapter as c14 } from "@/content/chapters/14-kommandozeile";
import { chapter as c15 } from "@/content/chapters/15-apis";
import { chapter as c16 } from "@/content/chapters/16-app-bauen";
import { chapter as c17 } from "@/content/chapters/17-computer-use";
import { chapter as c18 } from "@/content/chapters/18-lokale-kis";
import { chapter as c19 } from "@/content/chapters/19-medien";
import { chapter as c20 } from "@/content/chapters/20-agenten";
import { chapter as c21 } from "@/content/chapters/21-mcp";
import { chapter as c22 } from "@/content/chapters/22-rag";
import { chapter as c23 } from "@/content/chapters/23-automation";
import { chapter as c24 } from "@/content/chapters/24-glossar";
import { chapter as c25 } from "@/content/chapters/25-cheatsheets";

export const chapters: Chapter[] = [
  c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12, c13, c14, c15, c16, c17, c18, c19, c20, c21, c22, c23, c24, c25,
].sort((a, b) => a.order - b.order);

export function getChapter(slug: string): Chapter | undefined {
  return chapters.find((chapter) => chapter.slug === slug);
}

export function neighbors(slug: string): { prev?: Chapter; next?: Chapter } {
  const index = chapters.findIndex((chapter) => chapter.slug === slug);
  if (index < 0) return {};
  return { prev: chapters[index - 1], next: chapters[index + 1] };
}
