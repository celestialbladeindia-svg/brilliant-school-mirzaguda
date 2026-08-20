"use client";

import { useEffect, useMemo, useState } from "react";

const THEMES = [
  ["brilliant", "Brilliant Classic"], ["ios", "iOS"], ["harmony", "HarmonyOS"], ["oneui", "One UI"],
  ["material", "Material You"], ["fluent", "Fluent"], ["macos", "macOS"], ["pixel", "Pixel"], ["cyber", "Cyber"],
] as const;

type Tab = "home" | "themes" | "accessibility" | "performance" | "tools" | "admin";

export default function UniversalControlCenter({ admin = false }: { admin?: boolean }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("home");
  const [scale, setScale] = useState(100);
  const [installEvent, setInstallEvent] = useState<any>(null);
  const [preview, setPreview] = useState<"phone" | "tablet" | "laptop" | "desktop" | null>(null);
  const [online, setOnline] = useState(true);
  const [undoAvailable, setUndoAvailable] = useState(false);

  useEffect(() => {
    const saved = Number(localStorage.getItem("brilliant-ui-scale"));
    if (Number.isFinite(saved)) setScale(Math.min(120, Math.max(80, saved)));
    const before = () => setInstallEvent((event) => event);
    const onBeforeInstall = (event: Event) => { event.preventDefault(); setInstallEvent(event); };
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    setOnline(navigator.onLine);
    void before;
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  const settings = useMemo(() => {
    try { return JSON.parse(localStorage.getItem("brilliant-site-settings") || "{}"); } catch { return {}; }
  }, [open, tab]);

  const applyTheme = (theme: string) => {
    try {
      const previous = localStorage.getItem("brilliant-site-settings");
      localStorage.setItem("brilliant-site-settings-undo", previous || "{}");
      const next = { ...settings, themeLab: theme };
      localStorage.setItem("brilliant-site-settings", JSON.stringify(next));
      document.documentElement.dataset.themeLab = theme;
      setUndoAvailable(true);
      window.dispatchEvent(new Event("brilliant:settings-changed"));
    } catch {}
  };

  const updateScale = (value: number) => {
    const next = Math.min(120, Math.max(80, Math.round(value)));
    localStorage.setItem("brilliant-ui-scale", String(next));
    document.documentElement.style.setProperty("--ui-scale", String(next / 100));
    setScale(next);
  };

  const performance = (mode: "saver" | "balanced" | "high") => {
    try {
      const previous = localStorage.getItem("brilliant-site-settings");
      localStorage.setItem("brilliant-site-settings-undo", previous || "{}");
      const current = JSON.parse(previous || "{}");
      const next = { ...current, saver: mode === "saver", reduceMotion: mode === "saver" || mode === "balanced" };
      localStorage.setItem("brilliant-site-settings", JSON.stringify(next));
      document.documentElement.classList.toggle("settings-saver", mode === "saver");
      document.documentElement.classList.toggle("settings-reduceMotion", mode !== "high");
      setUndoAvailable(true);
    } catch {}
  };

  const undo = () => {
    const previous = localStorage.getItem("brilliant-site-settings-undo");
    if (!previous) return;
    localStorage.setItem("brilliant-site-settings", previous);
    localStorage.removeItem("brilliant-site-settings-undo");
    setUndoAvailable(false);
    window.location.reload();
  };

  const resetUi = () => {
    localStorage.removeItem("brilliant-site-settings");
    localStorage.removeItem("brilliant-ui-scale");
    window.location.reload();
  };

  const requestInstall = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    setInstallEvent(null);
  };

  const openFinder = () => {
    setOpen(false);
    document.querySelector<HTMLElement>(".site-finder-trigger")?.click();
    window.dispatchEvent(new Event("brilliant:open-finder"));
  };

  return <>
    <button className="ucc-trigger" aria-label="Open control center" aria-expanded={open} onClick={() => setOpen(value => !value)}><span>•••</span></button>
    {open && <div className="ucc-scrim" onClick={() => setOpen(false)} />}
    <aside className={`ucc-panel ${open ? "open" : ""}`} aria-hidden={!open}>
      <header className="ucc-header"><div><small>BRILLIANT SCHOOL</small><h2>Control Center</h2></div><button onClick={() => setOpen(false)}>×</button></header>
      <nav className="ucc-tabs" aria-label="Control Center sections">
        {(["home", "themes", "accessibility", "performance", "tools", ...(admin ? ["admin"] : [])] as Tab[]).map(item => <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>{item === "home" ? "Overview" : item === "admin" ? "Admin" : item[0].toUpperCase() + item.slice(1)}</button>)}
      </nav>

      {tab === "home" && <section className="ucc-content">
        <div className="ucc-status"><span className={online ? "live-dot" : "offline-dot"} />{online ? "Online" : "Offline"}<b>{admin ? "Admin tools available" : "Public controls"}</b></div>
        <button className="ucc-big" onClick={openFinder}><span>⌕</span><div><b>Finder</b><small>Search the school website</small></div><strong>⌘K</strong></button>
        <div className="ucc-grid"><button onClick={() => setTab("themes")}>Themes<small>Change the full UI system</small></button><button onClick={() => setTab("accessibility")}>Accessibility<small>Comfort and reading options</small></button><button onClick={() => setTab("performance")}>Performance<small>Animation quality and battery</small></button><button onClick={() => setTab("tools")}>Tools<small>Install, shortcuts & preview</small></button></div>
        <div className="ucc-row"><span>Interface size</span><div><button onClick={() => updateScale(scale - 5)}>A−</button><b>{scale}%</b><button onClick={() => updateScale(scale + 5)}>A+</button></div></div>
        {undoAvailable && <button className="ucc-undo" onClick={undo}>Undo last UI change</button>}
        <button className="ucc-reset" onClick={resetUi}>Reset UI preferences</button>
      </section>}

      {tab === "themes" && <section className="ucc-content"><p className="ucc-intro">Theme Preview Sandbox — try a complete visual system instantly. Apply is immediate and remembered.</p><div className="ucc-theme-grid">{THEMES.map(([id, name]) => <button key={id} className={settings.themeLab === id ? "selected" : ""} onClick={() => applyTheme(id)}><span className={`theme-swatch ${id}`} /><b>{name}</b>{settings.themeLab === id && <small>Active ✓</small>}</button>)}</div></section>}

      {tab === "accessibility" && <section className="ucc-content"><p className="ucc-intro">These controls write into the same settings system as the main Settings panel.</p><button className="ucc-toggle-row" onClick={() => { const next = { ...settings, largeText: !settings.largeText }; localStorage.setItem("brilliant-site-settings", JSON.stringify(next)); window.location.reload(); }}>Large text <strong>{settings.largeText ? "ON" : "OFF"}</strong></button><button className="ucc-toggle-row" onClick={() => { const next = { ...settings, highContrast: !settings.highContrast }; localStorage.setItem("brilliant-site-settings", JSON.stringify(next)); window.location.reload(); }}>High contrast <strong>{settings.highContrast ? "ON" : "OFF"}</strong></button><button className="ucc-toggle-row" onClick={() => { const next = { ...settings, reduceMotion: !settings.reduceMotion }; localStorage.setItem("brilliant-site-settings", JSON.stringify(next)); window.location.reload(); }}>Reduce motion <strong>{settings.reduceMotion ? "ON" : "OFF"}</strong></button><button className="ucc-toggle-row" onClick={() => { const next = { ...settings, grayscale: !settings.grayscale }; localStorage.setItem("brilliant-site-settings", JSON.stringify(next)); window.location.reload(); }}>Grayscale <strong>{settings.grayscale ? "ON" : "OFF"}</strong></button><button className="ucc-link" onClick={() => { setOpen(false); window.dispatchEvent(new Event("brilliant:open-settings")); }}>Open full Accessibility settings →</button></section>}

      {tab === "performance" && <section className="ucc-content"><p className="ucc-intro">Choose how much visual work the site should perform.</p><div className="ucc-perf-grid"><button onClick={() => performance("saver")}><b>Battery Saver</b><small>Minimal animation/effects</small></button><button onClick={() => performance("balanced")}><b>Balanced</b><small>Calm motion, full UI</small></button><button onClick={() => performance("high")}><b>High Quality</b><small>Full motion and effects</small></button></div><div className="ucc-scale"><b>Interface size</b><input type="range" min="80" max="120" step="5" value={scale} onChange={e => updateScale(Number(e.target.value))}/><span>{scale}%</span></div></section>}

      {tab === "tools" && <section className="ucc-content"><button className="ucc-tool" onClick={requestInstall} disabled={!installEvent}><b>Install website</b><small>{installEvent ? "Install as an app" : "Install prompt unavailable on this browser"}</small></button><button className="ucc-tool" onClick={() => setPreview("phone")}><b>Responsive preview</b><small>Open the site in a device frame</small></button><button className="ucc-tool" onClick={() => { window.dispatchEvent(new KeyboardEvent("keydown", { key: "?" })); setOpen(false); }}><b>Keyboard shortcuts</b><small>Press ? for the shortcut sheet / Admin Assist</small></button><a className="ucc-tool" href="mailto:brilliantschoolm@gmail.com?subject=Brilliant%20School%20website%20feedback"><b>Feedback</b><small>Send website feedback</small></a></section>}

      {tab === "admin" && admin && <section className="ucc-content"><button className="ucc-tool" onClick={() => window.open("/ADMINISTRATIVEHALL", "_self")}><b>Administrative Hall</b><small>Open the management workspace</small></button><button className="ucc-tool" onClick={() => window.open("/ADMINISTRATIVEHALL/security", "_self")}><b>Security Dashboard</b><small>Sessions, access and emergency controls</small></button><button className="ucc-tool" onClick={() => window.open("/ADMINISTRATIVEHALL/system", "_self")}><b>System Operations</b><small>Health, recovery and maintenance tools</small></button><button className="ucc-tool" onClick={() => window.open("/ADMINISTRATIVEHALL/history", "_self")}><b>Version History</b><small>Review and restore published states</small></button><button className="ucc-tool" onClick={() => window.open("/", "_blank", "noopener,noreferrer")}><b>Preview as visitor</b><small>Open a clean public-site view</small></button><div className="ucc-role-note">Role preview is intentionally non-privileged: it opens the public visitor experience rather than impersonating another administrator.</div></section>}

      <footer className="ucc-footer"><span>Settings remain available through the site's native settings surface.</span>{admin && <b>ADMIN</b>}</footer>
    </aside>

    {preview && <div className="ucc-preview-backdrop" onClick={() => setPreview(null)}><div className={`ucc-device ${preview}`} onClick={e => e.stopPropagation()}><header><b>{preview[0].toUpperCase() + preview.slice(1)} Preview</b><button onClick={() => setPreview(null)}>×</button></header><iframe src="/" title="Responsive website preview" /></div></div>}
    <style>{css}</style>
  </>;
}

const css = `.ucc-trigger{position:fixed;right:18px;top:18px;z-index:1400;width:42px;height:42px;border:1px solid #d6e0e7;border-radius:50%;background:rgba(255,255,255,.94);backdrop-filter:blur(14px);box-shadow:0 12px 35px #071a3518;color:#102039;font:900 17px Arial;letter-spacing:2px;cursor:pointer}.ucc-trigger span{position:relative;top:-2px}.ucc-scrim{position:fixed;inset:0;background:#071a3522;backdrop-filter:blur(2px);z-index:1398}.ucc-panel{position:fixed;right:16px;top:68px;z-index:1399;width:min(420px,calc(100vw - 24px));max-height:calc(100vh - 84px);overflow:auto;transform:translateY(-12px) scale(.98);opacity:0;pointer-events:none;transition:.18s ease;background:rgba(255,255,255,.98);border:1px solid #d8e1e7;border-radius:24px;box-shadow:0 28px 90px #071a3530;color:#102039;font-family:Arial,sans-serif}.ucc-panel.open{transform:none;opacity:1;pointer-events:auto}.ucc-header{display:flex;justify-content:space-between;padding:18px 18px 10px}.ucc-header small{font-size:8px;color:#b0831d;letter-spacing:.14em;font-weight:900}.ucc-header h2{margin:6px 0 0;font-size:24px;letter-spacing:-.04em}.ucc-header>button{border:0;border-radius:10px;background:#edf2f5;width:32px;height:32px;font-size:18px;cursor:pointer}.ucc-tabs{display:flex;gap:6px;padding:0 14px 12px;overflow:auto;border-bottom:1px solid #e7ecef}.ucc-tabs button{white-space:nowrap;border:0;background:#f4f7f8;border-radius:999px;padding:8px 11px;font-size:9px;font-weight:900;color:#647386;cursor:pointer}.ucc-tabs button.active{background:#071a35;color:#fff}.ucc-content{padding:15px 16px 18px}.ucc-status{display:flex;align-items:center;gap:7px;color:#68788b;font-size:9px;margin-bottom:10px}.ucc-status b{margin-left:auto;color:#0d67b6}.live-dot,.offline-dot{width:7px;height:7px;border-radius:50%;display:inline-block}.live-dot{background:#2f9364;box-shadow:0 0 0 4px #2f93641a}.offline-dot{background:#b33e3e}.ucc-big{width:100%;display:flex;align-items:center;gap:12px;border:1px solid #dbe4e9;background:#f8fafb;border-radius:16px;padding:13px;text-align:left;cursor:pointer}.ucc-big>span{font-size:20px}.ucc-big div{flex:1}.ucc-big b,.ucc-big small{display:block}.ucc-big b{font-size:12px}.ucc-big small{font-size:9px;color:#7a8897;margin-top:3px}.ucc-big strong{font-size:9px;color:#778595}.ucc-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:8px}.ucc-grid button{border:1px solid #e0e7eb;border-radius:13px;background:#fff;text-align:left;padding:11px;cursor:pointer}.ucc-grid b,.ucc-grid small{display:block}.ucc-grid small{color:#7a8897;font-size:8px;line-height:1.35;margin-top:3px}.ucc-row{display:flex;justify-content:space-between;align-items:center;margin-top:13px;padding:11px 0;border-top:1px solid #edf0f2;font-size:10px}.ucc-row div{display:flex;align-items:center;gap:8px}.ucc-row button{border:0;border-radius:8px;background:#eef2f4;padding:7px 9px;font-weight:900;cursor:pointer}.ucc-row b{min-width:38px;text-align:center;font-size:9px}.ucc-undo,.ucc-reset{width:100%;border:0;border-radius:10px;padding:10px;margin-top:7px;font-size:9px;font-weight:900;cursor:pointer}.ucc-undo{background:#0d67b6;color:#fff}.ucc-reset{background:#edf2f5;color:#68788b}.ucc-intro{font-size:10px;line-height:1.6;color:#69798b;margin:0 0 12px}.ucc-theme-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ucc-theme-grid button{position:relative;border:1px solid #dce4e9;border-radius:14px;background:#fff;padding:10px;text-align:left;display:grid;grid-template-columns:34px 1fr;gap:9px;align-items:center;cursor:pointer}.ucc-theme-grid button.selected{border-color:#0d67b6;box-shadow:0 0 0 2px #0d67b61a}.ucc-theme-grid b{font-size:9px}.ucc-theme-grid small{grid-column:2;color:#2f9364;font-size:8px}.theme-swatch{width:34px;height:34px;border-radius:12px;background:#071a35;display:block}.theme-swatch.ios{background:linear-gradient(135deg,#f4f7fb,#d7e7ff)}.theme-swatch.oneui{border-radius:999px;background:#eef4fa}.theme-swatch.harmony{background:#ecefff}.theme-swatch.material{background:#d7e8ff}.theme-swatch.fluent{background:linear-gradient(135deg,#dce8ef,#ffffff)}.theme-swatch.macos{background:linear-gradient(135deg,#f1f1f4,#d8d9df)}.theme-swatch.pixel{background:#f4f1fb}.theme-swatch.cyber{background:linear-gradient(135deg,#070d1b,#1a294c)}.ucc-toggle-row{width:100%;display:flex;justify-content:space-between;border:1px solid #e0e7eb;background:#fff;border-radius:12px;padding:12px;margin-bottom:7px;font-size:10px;text-align:left;cursor:pointer}.ucc-toggle-row strong{color:#0d67b6;font-size:8px}.ucc-link{border:0;background:none;color:#0d67b6;font-weight:900;font-size:10px;padding:10px 0;cursor:pointer}.ucc-perf-grid{display:grid;grid-template-columns:1fr;gap:7px}.ucc-perf-grid button,.ucc-tool{display:block;width:100%;text-align:left;border:1px solid #e0e7eb;border-radius:12px;background:#fff;padding:11px;cursor:pointer;text-decoration:none;color:#102039}.ucc-perf-grid b,.ucc-perf-grid small,.ucc-tool b,.ucc-tool small{display:block}.ucc-perf-grid b,.ucc-tool b{font-size:10px}.ucc-perf-grid small,.ucc-tool small{font-size:8px;color:#788696;margin-top:3px}.ucc-scale{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;margin-top:12px;font-size:10px}.ucc-scale input{grid-column:1/-1;width:100%}.ucc-tool{margin-bottom:7px}.ucc-tool:disabled{opacity:.45;cursor:not-allowed}.ucc-role-note{margin-top:8px;background:#f8fafb;border-radius:10px;padding:10px;color:#748295;font-size:8px;line-height:1.5}.ucc-footer{border-top:1px solid #e7ecef;padding:11px 16px;display:flex;justify-content:space-between;font-size:8px;color:#7b8998}.ucc-footer b{color:#b0831d;letter-spacing:.12em}.ucc-preview-backdrop{position:fixed;inset:0;z-index:1500;background:#071a3566;backdrop-filter:blur(5px);display:grid;place-items:center}.ucc-device{background:#111;border:1px solid #374252;border-radius:22px;overflow:hidden;box-shadow:0 30px 90px #0008;display:flex;flex-direction:column}.ucc-device.phone{width:min(390px,90vw);height:min(780px,90vh)}.ucc-device.tablet{width:min(700px,92vw);height:min(900px,88vh)}.ucc-device.laptop{width:min(1100px,94vw);height:min(720px,88vh)}.ucc-device.desktop{width:min(1400px,96vw);height:min(860px,90vh)}.ucc-device header{height:42px;display:flex;justify-content:space-between;align-items:center;padding:0 13px;background:#172131;color:#fff;font:800 10px Arial}.ucc-device header button{border:0;background:#29384b;color:#fff;border-radius:8px;width:28px;height:28px;cursor:pointer}.ucc-device iframe{border:0;background:#fff;flex:1;width:100%}@media(max-width:600px){.ucc-trigger{right:11px;top:11px}.ucc-panel{right:10px;top:62px;border-radius:20px}.ucc-grid{grid-template-columns:1fr 1fr}}`;
