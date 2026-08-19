"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type HelperContext = { label: string; title: string; tip: string; action?: string; href?: string };

const contexts: Array<{ match: string; value: HelperContext }> = [
  { match: "/ADMINISTRATIVEHALL/control", value: { label: "CONTROL", title: "Everything at a glance", tip: "Use the Control Centre to jump into any Administrative Hall system.", action: "Open Management", href: "/ADMINISTRATIVEHALL/management" } },
  { match: "/ADMINISTRATIVEHALL/management", value: { label: "MANAGEMENT", title: "Pick a system to manage", tip: "Management is the directory. Open a module to edit real school data or review a system.", action: "Open School Content", href: "/ADMINISTRATIVEHALL/content" } },
  { match: "/ADMINISTRATIVEHALL/content", value: { label: "CONTENT", title: "Public information editor", tip: "Changes saved here are persisted to the school's public content registry.", action: "Open Social Media", href: "/ADMINISTRATIVEHALL/social" } },
  { match: "/ADMINISTRATIVEHALL/honors", value: { label: "HONORS", title: "Recognition & leadership", tip: "Review honors and leadership records before publishing them publicly.", action: "Open Voting", href: "/ADMINISTRATIVEHALL/voting" } },
  { match: "/ADMINISTRATIVEHALL/voting", value: { label: "VOTING", title: "Highest Honor process", tip: "Build the eligible ballot, review candidates and manage the Highest Honor workflow.", action: "Open Honors", href: "/ADMINISTRATIVEHALL/honors" } },
  { match: "/ADMINISTRATIVEHALL/publishing", value: { label: "RELEASE", title: "Preview before publishing", tip: "Preview the public site first, then publish approved changes.", action: "Preview Site", href: "/" } },
  { match: "/ADMINISTRATIVEHALL/admins", value: { label: "ACCESS", title: "Administrator access", tip: "Account and permission controls belong here. Treat destructive changes carefully.", action: "Open Security", href: "/ADMINISTRATIVEHALL/security" } },
  { match: "/ADMINISTRATIVEHALL/system", value: { label: "SYSTEM", title: "System operations", tip: "Health, recovery and operational controls live here.", action: "Open Audit Log", href: "/ADMINISTRATIVEHALL/audit" } },
];

const fallback: HelperContext = { label: "ADMIN HALL", title: "Need a hand?", tip: "This helper changes with the page. Use Admin Assist for the full module navigator." };

export default function DynamicAdminHelper() {
  const pathname = usePathname();
  const router = useRouter();
  const [expanded, setExpanded] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  const context = useMemo(() => contexts.find((item) => pathname === item.match || pathname.startsWith(`${item.match}/`))?.value ?? fallback, [pathname]);

  useEffect(() => {
    setDismissed(false);
    setExpanded(true);
  }, [pathname]);

  if (dismissed) return <button className="dynamic-helper-mini" onClick={() => setDismissed(false)} aria-label="Show dynamic Admin Hall helper">?</button>;

  const href = context.href;
  const action = context.action;

  const openAssist = () => window.dispatchEvent(new KeyboardEvent("keydown", { key: "?" }));
  const runAction = () => {
    if (!href) return;
    if (href === "/") window.open("/", "_blank", "noopener,noreferrer");
    else router.push(href);
  };

  return <>
    <div className={`dynamic-helper ${expanded ? "is-expanded" : "is-collapsed"}`} aria-label="Dynamic Administrative Hall helper">
      <button className="dynamic-helper-main" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>
        <span className="dynamic-helper-dot" />
        <span className="dynamic-helper-label">{context.label}</span>
        <strong>{expanded ? context.title : "Admin Helper"}</strong>
        <span className="dynamic-helper-chevron">{expanded ? "⌃" : "⌄"}</span>
      </button>
      {expanded && <div className="dynamic-helper-body">
        <p>{context.tip}</p>
        <div className="dynamic-helper-actions">
          {action && href && <button onClick={runAction}>{action} →</button>}
          <button onClick={openAssist}>Admin Assist</button>
          <button className="dismiss" onClick={() => setDismissed(true)} aria-label="Dismiss helper">×</button>
        </div>
      </div>}
    </div>
    <style>{css}</style>
  </>;
}

const css = `.dynamic-helper{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:1180;width:min(560px,calc(100vw - 28px));font-family:Arial,sans-serif;color:#102039}.dynamic-helper-main{width:100%;display:flex;align-items:center;gap:9px;border:1px solid #d8e1e7;background:rgba(255,255,255,.96);backdrop-filter:blur(14px);border-radius:999px;padding:10px 13px;box-shadow:0 14px 40px #071a3518;cursor:pointer;text-align:left}.dynamic-helper-dot{width:7px;height:7px;border-radius:50%;background:#2f9364;box-shadow:0 0 0 4px #2f93641a;flex:none}.dynamic-helper-label{font:900 7px Arial;letter-spacing:.14em;color:#b0831d;white-space:nowrap}.dynamic-helper-main strong{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1}.dynamic-helper-chevron{font-size:12px;color:#758397}.dynamic-helper-body{margin-top:7px;background:rgba(255,255,255,.98);border:1px solid #d8e1e7;border-radius:16px;padding:12px 13px;box-shadow:0 18px 45px #071a3520}.dynamic-helper-body p{margin:0;color:#68788b;font-size:10px;line-height:1.55}.dynamic-helper-actions{display:flex;gap:6px;align-items:center;margin-top:9px}.dynamic-helper-actions button{border:0;border-radius:9px;background:#071a35;color:#fff;padding:8px 10px;font:800 8px Arial;cursor:pointer}.dynamic-helper-actions button:first-child{background:#0d67b6}.dynamic-helper-actions .dismiss{margin-left:auto;background:#edf2f5;color:#68788b;font-size:14px;width:27px;height:27px;padding:0}.dynamic-helper-mini{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:1180;width:32px;height:32px;border:1px solid #d8e1e7;border-radius:50%;background:#fff;color:#0d67b6;font-weight:900;box-shadow:0 12px 30px #071a3518;cursor:pointer}@media(max-width:520px){.dynamic-helper{top:10px}.dynamic-helper-main{padding:9px 11px}.dynamic-helper-label{display:none}.dynamic-helper-body{padding:11px}.dynamic-helper-actions{flex-wrap:wrap}}`;
