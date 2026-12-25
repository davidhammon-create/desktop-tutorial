import Link from "next/link";

export default function NotFound() {
  return (
    <div className="article">
      <div className="eyebrow">Fehler</div>
      <h1>Seite nicht gefunden</h1>
      <p className="lede">Diese Adresse gibt es im Leitfaden nicht. Zurück zur Startseite oder in die Suche.</p>
      <p>
        <Link href="/">Start</Link>
        {" · "}
        <Link href="/suche">Suche</Link>
      </p>
    </div>
  );
}
