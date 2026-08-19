"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type Module = { title: string; href: string; keywords: string[]; tip: string };

const modules: Module[] = [
  { title: "Control Centre", href: "/ADMINISTRATIVEHALL/control", keywords: ["control", "dashboard", "home"], tip: "Your central map of every Administrative Hall module." },
  { title: "Website Content", href: "/ADMINISTRATIVEHALL/content", keywords: ["website", "content", "school", "homepage"], tip: "Edit public-facing school information." },
  { title: "Honors & Leadership", href: "/ADMINISTRATIVEHALL/honors", keywords: ["honors", "captain", "leadership", "portraits"], tip: "Manage recognition and leadership records." },
  { title: "Houses", href: "/ADMINISTRATIVEHALL/houses", keywords: ["houses", "house"], tip: "Manage public House information." },
  { title: "Media Library", href: "/ADMINISTRATIVEHALL/media", keywords: ["media", "photos", "images", "gallery"], tip: "Organize reusable public-site media." },
  { title: "Events", href: "/ADMINISTRATIVEHALL/events", keywords: ["events", "calendar", "dates"], tip: "Manage upcoming and archived public events." },
  { title: "SEO & Accessibility", href: "/ADMINISTRATIVEHALL/seo", keywords: ["seo", "accessibility", "metadata", "sitemap"], tip: "Review public metadata and accessibility." },
  { title: "Administrators", href: "/ADMINISTRATIVEHALL/admins", keywords: ["admins", "users", "permissions", "access"], tip: "Super Admin-only account and permission management." },
  { title: "Academic Years", href: "/ADMINISTRATIVEHALL/academic-years", keywords: ["years", "archive", "academic"], tip: "Keep school-year records separated." },
  { title: "Version History", href: "/ADMINISTRATIVEHALL/history", keywords: ["history", "versions", "restore"], tip: "Review previously published configurations." },
  { title: "Audit Log", href: "/ADMINISTRATIVEHALL/audit", keywords: ["audit", "log", "activity", "security"], tip: "Review recorded administrative activity." },
  { title: "Security", href: "/ADMINISTRATIVEHALL/security", keywords: ["security", "sessions", "lockout"], tip: "Review security-sensitive controls." },
  { title: "Analytics", href: "/ADMINISTRATIVEHALL/analytics", keywords: ["analytics", "traffic", "visitors"], tip: "Review available public-site signals." },
  { title: "System Operations", href: "/ADMINISTRATIVEHALL/system", keywords: ["system", "backup", "cache", "health", "maintenance"], tip: "Operational and recovery controls." },
  { title: "Preview & Publish", href: "/ADMINISTRATIVEHALL/publishing", keywords: ["publish", "preview", "release"], tip: "Preview and release approved public changes." },
  { title: "Highest Honor Voting", href: "/ADMINISTRATIVEHALL/voting", keywords: ["vote", "voting", "highest honor", "ballot"], tip: "Prepare and manage the Highest Honor process." },
];

function contextFor(path: string) {
  const match = modules.find((m) => path === m.href || path.startsWith(`${m.href}/`));
  if (match) return match;
  if (path === "/ADMINISTRATIVEHALL") return { title: "Administrative Hall", tip: "Use the separate Dynamic Helper for page-specific guidance." };
  return { title: "Administrative Hall", tip: "Search or jump directly to an Administrative Hall module." };
}

export default function AdminAssist({ role }: { role: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [enabled, setEnabled] = useState(true);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("brilliant-admin-assist");
      if (stored === "off") setEnabled(false);
    } catch {}
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "?" || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) {
        event.preventDefault();
        setOpen(true);
        setEnabled(true);
        try { localStorage.setItem("brilliant-admin-assist", "on"); } catch {}
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const context = useMemo(() => contextFor(pathname), [pathname]);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return modules.slice(0, 7);
    return modules.filter((m) => `${m.title} ${m.keywords.join(" ")}`.toLowerCase().includes(q)).slice(0, 10);
  }, [query]);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    if (!next) setOpen(false);
    try { localStorage.setItem("brilliant-admin-assist", next ? "on" : "off"); } catch {}
  };

  const go = (href: string) => { setOpen(false); router.push(href); };

  return <>
    <button className="admin-assist-toggle" onClick={() => { if (!enabled) setEnabled(true); setOpen((value) => !value); }} aria-pressed={open} aria-label="Open Admin Assist">
      <span className="assist-icon">✦</span> Admin Assist <span>{enabled ? "ON" : "OFF"}</span>
    </button>
    {open && enabled && <div className="admin-assist-panel" role="dialog" aria-label="Admin Assist">
      <div className="admin-assist-head"><div><small>ADMIN ASSIST · {role === "superuser" ? "SUPER ADMIN" : "ADMIN"}</small><h2>{context.title}</h2></div><button onClick={() => setOpen(false)} aria-label="Close Admin Assist">×</button></div>
      <p className="admin-assist-tip">{context.tip}</p>
      <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search Administrative Hall…" aria-label="Search Administrative Hall modules" />
      <div className="admin-assist-results">{results.map((m) => <button key={m.href} onClick={() => go(m.href)}><b>{m.title}</b><small>{m.tip}</small></button>)}{results.length === 0 && <div className="admin-assist-empty">No matching module.</div>}</div>
      <div className="admin-assist-actions"><button onClick={() => window.open("/", "_blank", "noopener,noreferrer")}>Preview site ↗</button><button onClick={() => go("/ADMINISTRATIVEHALL/control")}>Control Centre</button><button onClick={() => go("/ADMINISTRATIVEHALL/system")}>System</button></div>
      <footer><span>Separate from Dynamic Helper</span><button onClick={toggle}>Turn Assist off</button></footer>
    </div>}
    <style>{css}</style>
  </>;
}

const css = `.admin-assist-toggle{position:fixed;right:18px;bottom:18px;z-index:1200;display:flex;align-items:center;gap:6px;border:1px solid #29405d;border-radius:999px;background:#071a35;color:#fff;padding:10px 13px;font:800 10px Arial;box-shadow:0 12px 35px #071a3540;cursor:pointer}.admin-assist-toggle span{color:#f2bd3f;font-size:8px;letter-spacing:.12em}.assist-icon{font-size:12px!important;color:#f2bd3f!important}.admin-assist-panel{position:fixed;right:18px;bottom:64px;z-index:1199;width:min(390px,calc(100vw - 28px));max-height:min(620px,calc(100vh - 90px));overflow:auto;background:#fff;color:#102039;border:1px solid #d7e1e8;border-radius:20px;box-shadow:0 25px 70px #071a3530;padding:18px;font-family:Arial,sans-serif}.admin-assist-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}.admin-assist-head small{font-size:8px;letter-spacing:.13em;color:#b0831d;font-weight:900}.admin-assist-head h2{font-size:23px;letter-spacing:-.04em;margin:6px 0}.admin-assist-head>button{border:0;background:#edf2f5;border-radius:9px;width:30px;height:30px;font-size:18px;cursor:pointer}.admin-assist-tip{font-size:11px;line-height:1.6;color:#68788b;margin:0 0 12px}.admin-assist-panel>input{width:100%;border:1px solid #d9e2e8;border-radius:10px;padding:11px 12px;outline:none;font-size:11px;background:#f9fbfc}.admin-assist-panel>input:focus{border-color:#0d67b6;box-shadow:0 0 0 3px #0d67b61a}.admin-assist-results{display:grid;gap:6px;margin-top:10px}.admin-assist-results button{display:block;text-align:left;border:1px solid #e1e7ec;background:#fff;border-radius:11px;padding:10px;cursor:pointer}.admin-assist-results button:hover{border-color:#8bb7d9;background:#f6fbff}.admin-assist-results b,.admin-assist-results small{display:block}.admin-assist-results b{font-size:11px}.admin-assist-results small{color:#748296;font-size:9px;line-height:1.45;margin-top:3px}.admin-assist-empty{padding:15px;text-align:center;color:#748296;font-size:10px}.admin-assist-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}.admin-assist-actions button{border:0;border-radius:9px;background:#071a35;color:#fff;padding:9px 10px;font-size:9px;font-weight:800;cursor:pointer}.admin-assist-actions button:first-child{background:#0d67b6}.admin-assist-panel footer{border-top:1px solid #e4e9ed;margin-top:14px;padding-top:11px;display:flex;justify-content:space-between;gap:10px;align-items:center;color:#7b8998;font-size:8px}.admin-assist-panel footer button{border:0;background:none;color:#a33f3f;font-weight:800;font-size:8px;cursor:pointer}@media(max-width:520px){.admin-assist-toggle{right:10px;bottom:10px}.admin-assist-panel{right:10px;bottom:55px}}`;
