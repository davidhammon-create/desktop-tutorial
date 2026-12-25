"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchChapters } from "@/lib/search";
import type { Chapter } from "@/lib/types";

export function SearchModal({
  open,
  onClose,
  chapters,
}: {
  open: boolean;
  onClose: () => void;
  chapters: Chapter[];
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => searchChapters(chapters, query), [chapters, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    inputRef.current?.focus();
    const catchKeys = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.length !== 1) return;
      if (document.activeElement === inputRef.current) return;
      setQuery((q) => q + e.key);
      inputRef.current?.focus();
      e.preventDefault();
    };
    window.addEventListener("keydown", catchKeys);
    return () => window.removeEventListener("keydown", catchKeys);
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="search-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Volltextsuche"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((n) => Math.min(n + 1, Math.max(hits.length - 1, 0)));
          }
          if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((n) => Math.max(n - 1, 0));
          }
          if (e.key === "Enter" && hits[active]) {
            window.location.href = `/kapitel/${hits[active].slug}`;
          }
        }}
      >
        <input
          ref={inputRef}
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Suche in allen Kapiteln…"
          aria-label="Suchbegriff"
        />
        <div className="search-results">
          {query.trim().length < 2 ? (
            <div className="search-hit">Tippe mindestens zwei Buchstaben. Beispiele: Prompt, Pull Request, Ollama, API-Key.</div>
          ) : hits.length === 0 ? (
            <div className="search-hit">Nichts gefunden für „{query}“.</div>
          ) : (
            hits.map((hit, i) => (
              <Link
                key={hit.slug}
                href={`/kapitel/${hit.slug}`}
                className={`search-hit${i === active ? " active" : ""}`}
                onClick={onClose}
              >
                <div className="hit-title">{hit.title}</div>
                <div className="hit-snip">{hit.snippet}</div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
