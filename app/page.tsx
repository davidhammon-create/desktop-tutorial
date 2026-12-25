import Link from "next/link";
import { Figure } from "@/components/Figures";
import { chapters } from "@/content";
import { SECTIONS } from "@/lib/types";

const featured = ["willkommen", "was-ist-ki", "prompten", "cursor", "github", "lokale-kis"];

export default function HomePage() {
  const cards = featured
    .map((slug) => chapters.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="hero">
      <div className="eyebrow">Handbuch</div>
      <h1 className="large-title">KI Leitfaden</h1>
      <p className="lede">
        Das übersichtlichste Schritt-für-Schritt-Buch für Menschen, die bei null anfangen – und trotzdem Profis werden. Klare deutsche Sprache, echte Beispiele, keine leeren Kapitel.
      </p>
      <div className="widget-grid">
        {cards.map((chapter) => (
          <Link className="widget" key={chapter.slug} href={`/kapitel/${chapter.slug}`}>
            <div className="kicker">{SECTIONS.find((s) => s.id === chapter.section)?.title}</div>
            <h3>{chapter.title}</h3>
            <p>{chapter.subtitle}</p>
          </Link>
        ))}
      </div>
      <figure className="figure">
        <Figure name="prompt-loop" />
        <figcaption>Vier Züge, die du in jedem Produkt wiederholst.</figcaption>
      </figure>
      <h2>Lernpfade</h2>
      <div className="path-list">
        <div className="path-card">
          <strong>Ich habe noch nie mit einer KI gesprochen</strong>
          <ol>
            <li><Link href="/kapitel/was-ist-ki">Was ist KI?</Link></li>
            <li><Link href="/kapitel/sicherheit">Sicherheit</Link></li>
            <li><Link href="/kapitel/prompten">Prompten</Link></li>
            <li><Link href="/kapitel/claude">Dann ein Produkt wählen</Link></li>
          </ol>
        </div>
        <div className="path-card">
          <strong>Ich will etwas bauen</strong>
          <ol>
            <li><Link href="/kapitel/cursor">Cursor</Link></li>
            <li><Link href="/kapitel/github">GitHub</Link></li>
            <li><Link href="/kapitel/kommandozeile">Kommandozeile</Link></li>
            <li><Link href="/kapitel/apis">APIs</Link></li>
            <li><Link href="/kapitel/app-bauen">App bauen</Link></li>
          </ol>
        </div>
        <div className="path-card">
          <strong>Daten sollen zu Hause bleiben</strong>
          <ol>
            <li><Link href="/kapitel/sicherheit">Sicherheit</Link></li>
            <li><Link href="/kapitel/lokale-kis">Lokale KIs</Link></li>
            <li><Link href="/kapitel/rag-daten">Daten & RAG</Link></li>
          </ol>
        </div>
      </div>
      <p style={{ marginTop: 28 }}>
        <Link href="/suche">Zur Volltextsuche</Link>
        {" · "}
        {chapters.length} Kapitel, jedes mit Schritten und Beispielen.
      </p>
    </div>
  );
}
