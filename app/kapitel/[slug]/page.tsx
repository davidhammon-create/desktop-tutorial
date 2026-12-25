import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/Blocks";
import { MarkDone } from "@/components/MarkDone";
import { chapters, getChapter, neighbors } from "@/content";
import { SECTIONS } from "@/lib/types";

export function generateStaticParams() {
  return chapters.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) return { title: "Kapitel" };
  return { title: `${chapter.title} · KI Leitfaden`, description: chapter.summary };
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();
  const { prev, next } = neighbors(slug);
  const section = SECTIONS.find((s) => s.id === chapter.section);
  const toc = chapter.blocks.filter((b) => b.type === "h2");

  return (
    <article className="article">
      <div className="eyebrow">{section?.title}</div>
      <h1>{chapter.title}</h1>
      <p className="lede">{chapter.subtitle}</p>
      <div className="meta">
        <span>{chapter.minutes} Min.</span>
        <span>{chapter.tags.slice(0, 4).join(" · ")}</span>
        <MarkDone slug={chapter.slug} />
      </div>
      {toc.length ? (
        <nav className="toc" aria-label="In diesem Kapitel">
          {toc.map((h) =>
            h.type === "h2" ? (
              <div key={h.id}>
                <a href={`#${h.id}`}>{h.text}</a>
              </div>
            ) : null,
          )}
        </nav>
      ) : null}
      <Blocks blocks={chapter.blocks} />
      <div className="pager">
        {prev ? (
          <Link href={`/kapitel/${prev.slug}`}>
            <div className="dir">Zurück</div>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/kapitel/${next.slug}`} style={{ textAlign: "right" }}>
            <div className="dir">Weiter</div>
            {next.title}
          </Link>
        ) : null}
      </div>
    </article>
  );
}
