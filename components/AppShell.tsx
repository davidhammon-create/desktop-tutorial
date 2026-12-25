"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { MenuIcon, MoonIcon, SearchIcon, SparkIcon, SunIcon } from "@/components/Icons";
import { SearchModal } from "@/components/SearchModal";
import { useTheme } from "@/components/ThemeProvider";
import { loadProgress, PROGRESS_EVENT } from "@/lib/progress";
import { SECTIONS, type Chapter } from "@/lib/types";

export function AppShell({
  chapters,
  children,
}: {
  chapters: Chapter[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setDone(loadProgress());
    setNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    const sync = () => setDone(loadProgress());
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!navOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNavOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const grouped = useMemo(
    () =>
      SECTIONS.map((section) => ({
        ...section,
        chapters: chapters.filter((c) => c.section === section.id).sort((a, b) => a.order - b.order),
      })),
    [chapters],
  );

  return (
    <div className="app-shell">
      {navOpen ? (
        <button className="nav-backdrop" aria-label="Menü schließen" onClick={() => setNavOpen(false)} />
      ) : null}
      <aside className={`sidebar${navOpen ? " open" : ""}`}>
        <Link href="/" className="brand" onClick={() => setNavOpen(false)}>
          <span className="brand-mark">
            <SparkIcon />
          </span>
          <span>
            <div className="brand-title">KI Leitfaden</div>
            <div className="brand-sub">Vom Nullpunkt zum Profi</div>
          </span>
        </Link>
        <button className="search-trigger" onClick={() => setOpen(true)}>
          <SearchIcon />
          Suchen
          <kbd>⌘K</kbd>
        </button>
        {grouped.map((group) =>
          group.chapters.length ? (
            <nav className="nav-section" key={group.id} aria-label={group.title}>
              <h2>{group.title}</h2>
              {group.chapters.map((chapter) => {
                const href = `/kapitel/${chapter.slug}`;
                const active = pathname === href;
                return (
                  <Link key={chapter.slug} href={href} className={`nav-link${active ? " active" : ""}`}>
                    <span className={`nav-dot${done[chapter.slug] ? "" : " off"}`} />
                    {chapter.title}
                  </Link>
                );
              })}
            </nav>
          ) : null,
        )}
      </aside>
      <div className="main">
        <div className="mobile-bar">
          <button className="icon-btn" onClick={() => setNavOpen((v) => !v)} aria-label="Menü">
            <MenuIcon />
          </button>
          <button className="search-trigger" onClick={() => setOpen(true)} style={{ width: "auto", flex: 1 }}>
            <SearchIcon /> Suchen
          </button>
          <button className="icon-btn" onClick={toggle} aria-label="Hell/Dunkel">
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
        <div className="topbar">
          <div />
          <button className="icon-btn" onClick={toggle} aria-label="Darstellung wechseln">
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
        {children}
      </div>
      <SearchModal open={open} onClose={() => setOpen(false)} chapters={chapters} />
    </div>
  );
}
