"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { chapters } from "@/content";
import { searchChapters } from "@/lib/search";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const hits = useMemo(() => searchChapters(chapters, query, 40), [query]);

  return (
    <div className="article">
      <div className="eyebrow">Suche</div>
      <h1>Volltextsuche</h1>
      <p className="lede">Alle Kapitel, Schritte, Beispiele und Spickzettel. Umlaute zählen: „für“ findet „fuer“.</p>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="z. B. Pull Request, Ollama, API-Key, Halluzination"
        aria-label="Suchbegriff"
        style={{
          width: "100%",
          padding: "14px 16px",
          borderRadius: 14,
          border: "1px solid var(--separator)",
          background: "var(--bg-elevated)",
          color: "var(--label)",
          margin: "12px 0 20px",
        }}
      />
      {query.trim().length < 2 ? (
        <p>Mindestens zwei Zeichen. Schnellzugriff im ganzen Handbuch: ⌘K oder Strg+K.</p>
      ) : hits.length === 0 ? (
        <p>Keine Treffer für „{query}“.</p>
      ) : (
        <div>
          {hits.map((hit) => (
            <Link key={hit.slug} href={`/kapitel/${hit.slug}`} className="search-hit">
              <div className="hit-title">{hit.title}</div>
              <div className="hit-snip">{hit.snippet}</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
