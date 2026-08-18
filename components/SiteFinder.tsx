"use client";

import { useEffect, useMemo, useState } from "react";

type Result = { title: string; detail: string; href?: string; kind: string };

const routes: Result[] = [
  { title: "Home", detail: "Brilliant School homepage", href: "/", kind: "Page" },
  { title: "Honors & Leadership", detail: "Awards, captains and house leadership", href: "/honors", kind: "Page" },
  { title: "Highest Honor", detail: "School-wide highest recognition", href: "/highest-honor", kind: "Page" },
  { title: "Events", detail: "School events and dates", href: "/events", kind: "Page" },
  { title: "Administrative Hall", detail: "School content management", href: "/ADMINISTRATIVEHALL", kind: "Admin" },
];

export default function SiteFinder() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>(routes);

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);

  useEffect(() => {
    if (!open) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      setResults(routes);
      return;
    }
    const pageItems = Array.from(document.querySelectorAll("h1,h2,h3,a,button"))
      .map((node) => {
        const title = (node.textContent || node.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim();
        const href = (node as HTMLAnchorElement).href || undefined;
        return title ? { title, detail: href ? new URL(href, window.location.href).pathname : "On this page", href, kind: "On page" } : null;
      })
      .filter(Boolean) as Result[];
    const all = [...routes, ...pageItems];
    const seen = new Set<string>();
    setResults(all.filter((item) => {
      const key = `${item.title}|${item.href || ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return `${item.title} ${item.detail}`.toLowerCase().includes(q);
    }).slice(0, 12));
  }, [query, open]);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  return <>
    <button className="site-finder-trigger" aria-label="Search the site" onClick={() => setOpen(true)}>
      <span>⌕</span><b>Search</b><kbd>⌘ K</kbd>
    </button>
    {open && <div className="finder-backdrop" onClick={close} />}
    {open && <section className="site-finder" role="dialog" aria-modal="true" aria-label="Site Finder">
      <div className="finder-search-row"><span className="finder-icon">⌕</span><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search pages, sections, events..." /><button onClick={close} aria-label="Close search">Esc</button></div>
      <div className="finder-results">
        {results.length ? results.map((result, index) => <a key={`${result.title}-${result.href || index}`} className="finder-result" href={result.href || "#"} onClick={close}>
          <span className="finder-result-icon">{result.kind === "Page" ? "↗" : result.kind === "Admin" ? "⚙" : "•"}</span>
          <span><b>{result.title}</b><small>{result.detail}</small></span><i>›</i>
        </a>) : <div className="finder-empty"><strong>No results</strong><span>Try another word or search a section name.</span></div>}
      </div>
      <footer className="finder-footer"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> open</span><span><kbd>Esc</kbd> close</span></footer>
    </section>}
  </>;
}
