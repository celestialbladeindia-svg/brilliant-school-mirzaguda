"use client";

import { useEffect, useMemo, useState } from "react";

type Result = { title: string; detail: string; href?: string; kind: string };
type Theme = "brilliant" | "ios" | "harmony" | "oneui" | "material" | "fluent" | "macos" | "pixel" | "cyber";

const routes: Result[] = [
  { title: "Home", detail: "Brilliant School homepage", href: "/", kind: "Page" },
  { title: "Honors & Leadership", detail: "Awards, captains and house leadership", href: "/honors", kind: "Page" },
  { title: "Highest Honor", detail: "School-wide highest recognition", href: "/highest-honor", kind: "Page" },
  { title: "Events", detail: "School events and dates", href: "/events", kind: "Page" },
];

const themeNames: Record<Theme, string> = {
  brilliant: "Brilliant Classic", ios: "iOS", harmony: "HarmonyOS", oneui: "One UI",
  material: "Material You", fluent: "Fluent", macos: "macOS", pixel: "Pixel", cyber: "Cyber",
};

const isDesktopWindowMode = () => window.matchMedia("(min-width: 900px) and (pointer:fine)").matches;

export default function SiteFinder() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>(routes);
  const [theme, setTheme] = useState<Theme>("brilliant");

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setTheme((root.dataset.themeLab as Theme) || "brilliant");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme-lab"] });
    return () => observer.disconnect();
  }, []);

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
      .filter((item): item is Result => Boolean(item) && !item.href?.toLowerCase().startsWith("/administrativehall"));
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

  const openSettings = () => {
    window.dispatchEvent(new CustomEvent("brilliant:open-settings"));
    close();
  };

  const openResult = (event: React.MouseEvent<HTMLAnchorElement>, result: Result) => {
    if (!result.href || result.href.startsWith("#")) return;
    if (result.href.toLowerCase().startsWith("/administrativehall")) return;
    if (!isDesktopWindowMode()) return;
    const url = new URL(result.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    event.preventDefault();
    window.dispatchEvent(new CustomEvent("brilliant:open-window", {
      detail: { href: `${url.pathname}${url.search}${url.hash}`, title: result.title },
    }));
    close();
  };

  const themeLabel = useMemo(() => themeNames[theme], [theme]);
  const searchPlaceholder = theme === "cyber" ? ">_ search school system..." : theme === "oneui" ? "Search school" : theme === "ios" ? "Search" : `Search ${themeLabel}`;

  return <>
    <div className="finder-utility" data-finder-theme={theme}>
      <button className="site-finder-trigger" aria-label="Search the site" onClick={() => setOpen(true)}>
        <span className="finder-trigger-icon">⌕</span><b>Search</b><kbd>⌘ K</kbd>
      </button>
      <button className="finder-settings-trigger" aria-label={`Open ${themeLabel} settings`} onClick={openSettings}>
        <span className="finder-settings-icon">{theme === "oneui" ? "•••" : theme === "cyber" ? "[=]" : "⚙"}</span>
      </button>
    </div>
    {open && <div className="finder-backdrop" onClick={close} />}
    {open && <section className="site-finder" data-finder-theme={theme} role="dialog" aria-modal="true" aria-label="Site Finder">
      <div className="finder-search-row"><span className="finder-icon">⌕</span><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder={searchPlaceholder} /><button onClick={close} aria-label="Close search">Esc</button></div>
      <div className="finder-results">
        {results.length ? results.map((result, index) => <a key={`${result.title}-${result.href || index}`} className="finder-result" href={result.href || "#"} onClick={(event) => openResult(event, result)}>
          <span className="finder-result-icon">{result.kind === "Page" ? "↗" : "•"}</span>
          <span><b>{result.title}</b><small>{result.detail}</small></span><i>›</i>
        </a>) : <div className="finder-empty"><strong>No results</strong><span>Try another word or search a section name.</span></div>}
      </div>
      <footer className="finder-footer"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> open</span><span><kbd>Esc</kbd> close</span><span>Desktop: windowed</span></footer>
    </section>}
  </>;
}
