"use client";

import { useEffect, useMemo, useState } from "react";

type Theme = "brilliant" | "ios" | "harmony" | "oneui" | "material" | "fluent" | "macos" | "pixel" | "cyber";
type Settings = {
  theme: "system" | "light" | "dark";
  themeLab: Theme;
  invert: boolean;
  saver: boolean;
  narrator: boolean;
  feedbacker: boolean;
  reduceMotion: boolean;
  highContrast: boolean;
  grayscale: boolean;
  warmTint: boolean;
  highlightLinks: boolean;
  focusMode: boolean;
  compact: boolean;
  largeText: boolean;
  widerText: boolean;
  cursorRing: boolean;
  readingGuide: boolean;
};

const defaults: Settings = {
  theme: "system", themeLab: "brilliant", invert: false, saver: false, narrator: false, feedbacker: true, reduceMotion: false,
  highContrast: false, grayscale: false, warmTint: false, highlightLinks: false, focusMode: false, compact: false,
  largeText: false, widerText: false, cursorRing: false, readingGuide: false,
};

const desktopThemes: { id: Theme; name: string; detail: string }[] = [
  { id: "brilliant", name: "Brilliant Classic", detail: "The native school identity" },
  { id: "fluent", name: "Fluent", detail: "Windows-inspired desktop glass" },
  { id: "macos", name: "macOS", detail: "Soft desktop surfaces" },
  { id: "cyber", name: "Cyber", detail: "High-tech neon interface" },
];

const mobileThemes: { id: Theme; name: string; detail: string }[] = [
  { id: "ios", name: "iOS", detail: "Soft, fluid mobile surfaces" },
  { id: "harmony", name: "HarmonyOS", detail: "Large cards and adaptive layouts" },
  { id: "oneui", name: "One UI", detail: "Comfortable, thumb-friendly layout" },
  { id: "material", name: "Material You", detail: "Dynamic, expressive components" },
  { id: "pixel", name: "Pixel", detail: "Clean Android-inspired minimalism" },
];

export default function SiteSettings() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<Settings>(defaults);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("brilliant-site-settings");
      if (stored) setSettings({ ...defaults, ...JSON.parse(stored) });
    } catch {}
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 900px) and (pointer: fine)");
    const updateDevice = () => setIsDesktop(media.matches);
    updateDevice();
    media.addEventListener("change", updateDevice);
    return () => media.removeEventListener("change", updateDevice);
  }, []);

  useEffect(() => {
    const openFromFinder = () => setOpen(true);
    window.addEventListener("brilliant:open-settings", openFromFinder);
    return () => window.removeEventListener("brilliant:open-settings", openFromFinder);
  }, []);

  useEffect(() => {
    localStorage.setItem("brilliant-site-settings", JSON.stringify(settings));
    const root = document.documentElement;
    root.dataset.theme = settings.theme;
    root.dataset.themeLab = settings.themeLab;
    for (const [key, value] of Object.entries(settings)) {
      if (typeof value === "boolean") root.classList.toggle(`settings-${key}`, value);
    }
    root.classList.toggle("theme-desktop", isDesktop);
    root.classList.toggle("theme-mobile", !isDesktop);

    const onPointerMove = (event: PointerEvent) => {
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
      root.style.setProperty("--guide-y", `${event.clientY}px`);
    };
    document.addEventListener("pointermove", onPointerMove, { passive: true });

    const speak = (event: Event) => {
      if (!settings.narrator || !("speechSynthesis" in window)) return;
      const target = event.target as HTMLElement | null;
      const readable = target?.closest("h1,h2,h3,p,button,a,[aria-label]") as HTMLElement | null;
      if (!readable || readable.closest(".site-settings-panel")) return;
      const text = (readable.getAttribute("aria-label") || readable.textContent || "").replace(/\s+/g, " ").trim();
      if (!text || text.length > 220) return;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    };
    document.addEventListener("dblclick", speak);

    const feedback = (event: PointerEvent) => {
      if (!settings.feedbacker) return;
      const target = event.target as HTMLElement | null;
      if (!target?.closest("button,a,[role='button'],input,select,textarea")) return;
      root.classList.remove("settings-feedback-pulse");
      void root.offsetWidth;
      root.classList.add("settings-feedback-pulse");
      window.setTimeout(() => root.classList.remove("settings-feedback-pulse"), 160);
      if ("vibrate" in navigator && settings.feedbacker && !settings.saver) {
        try { navigator.vibrate(8); } catch {}
      }
    };
    document.addEventListener("pointerdown", feedback, { passive: true });

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("dblclick", speak);
      document.removeEventListener("pointerdown", feedback);
    };
  }, [settings, isDesktop]);

  const themeLabel = useMemo(() => settings.theme === "system" ? "System" : settings.theme === "light" ? "Light" : "Dark", [settings.theme]);
  const availableThemes = isDesktop ? desktopThemes : mobileThemes;
  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => setSettings(prev => ({ ...prev, [key]: value }));
  const reset = () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSettings(defaults);
  };
  const selectTheme = (theme: Theme) => set("themeLab", theme);

  useEffect(() => {
    const allowed = (isDesktop ? desktopThemes : mobileThemes).some(theme => theme.id === settings.themeLab);
    if (!allowed) set("themeLab", isDesktop ? "brilliant" : "ios");
  }, [isDesktop]);

  return <>
    <style jsx global>{`
      html.settings-highContrast { --ink:#050505; --muted:#26313d; --line:#5a6570; --cream:#fff; }
      html.settings-highContrast body { text-shadow:none !important; }
      html.settings-highContrast a, html.settings-highContrast button { outline-color:#000; }
      html.settings-highContrast *:focus-visible { outline:3px solid #000 !important; outline-offset:3px !important; }
      html.settings-grayscale body { filter:grayscale(1); }
      html.settings-invert body { filter:invert(1) hue-rotate(180deg); }
      html.settings-invert body img, html.settings-invert body video { filter:invert(1) hue-rotate(180deg); }
      html.settings-warmTint body:after { content:""; position:fixed; inset:0; pointer-events:none; z-index:2147483000; background:rgba(255,194,112,.10); mix-blend-mode:multiply; }
      html.settings-highlightLinks a:not(.site-settings-trigger) { text-decoration:underline !important; text-decoration-thickness:2px !important; text-underline-offset:4px !important; }
      html.settings-largeText body { font-size:18px; }
      html.settings-largeText h1 { font-size:clamp(52px,6.2vw,86px) !important; }
      html.settings-largeText h2 { font-size:clamp(40px,4.8vw,64px) !important; }
      html.settings-largeText p, html.settings-largeText li { font-size:1.08em; }
      html.settings-widerText .container, html.settings-widerText .section-head, html.settings-widerText .hero-copy>p { max-width:1400px; }
      html.settings-widerText .about-copy p, html.settings-widerText .activity-copy>p:not(.section-kicker), html.settings-widerText .contact-intro { max-width:760px; }
      html.settings-focusMode body:before { content:""; position:fixed; inset:0; pointer-events:none; z-index:2147482990; background:rgba(7,26,53,.08); }
      html.settings-focusMode .hero-glow, html.settings-focusMode .floating-badge, html.settings-focusMode .hero:after, html.settings-focusMode .achievement-feature:before { opacity:.12 !important; }
      html.settings-compact .section { padding-top:70px; padding-bottom:70px; }
      html.settings-compact .container { width:min(1180px,calc(100% - 32px)); }
      html.settings-compact .facility-grid, html.settings-compact .activity-grid, html.settings-compact .achievement-grid { gap:10px; }
      html.settings-reduceMotion *, html.settings-saver * { animation-duration:.01ms !important; animation-iteration-count:1 !important; transition-duration:.01ms !important; scroll-behavior:auto !important; }
      html.settings-saver .hero-glow, html.settings-saver .floating-badge { filter:none !important; }
      html.settings-cursorRing:after { content:""; position:fixed; left:var(--cursor-x,0); top:var(--cursor-y,0); width:28px; height:28px; border:2px solid currentColor; border-radius:50%; transform:translate(-50%,-50%); pointer-events:none; z-index:2147483001; opacity:.65; mix-blend-mode:difference; }
      html.settings-readingGuide:before { content:""; position:fixed; left:0; right:0; top:var(--guide-y,50vh); height:2px; background:rgba(242,189,63,.85); box-shadow:0 0 0 1px rgba(7,26,53,.08); pointer-events:none; z-index:2147482999; }
      html.settings-feedback-pulse button:active, html.settings-feedback-pulse a:active { transform:scale(.985); }
      @media (prefers-reduced-motion:reduce) {
        html * { animation-duration:.01ms !important; transition-duration:.01ms !important; scroll-behavior:auto !important; }
      }
      @media (max-width:899px) {
        html.settings-largeText body { font-size:17px; }
        html.settings-compact .section { padding-top:54px; padding-bottom:54px; }
      }
    `}</style>

    <button className="site-settings-trigger" aria-label="Open site settings" aria-expanded={open} onClick={() => setOpen(v => !v)}>
      <span className="settings-gear">⚙</span><span className="settings-trigger-label">Settings</span>
    </button>
    {open && <div className="settings-backdrop" onClick={() => setOpen(false)} />}
    <aside className={`site-settings-panel ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <div className="settings-header"><div><small>BRILLIANT SCHOOL</small><h2>Settings</h2></div><button onClick={() => setOpen(false)} aria-label="Close settings">×</button></div>

      <section className="settings-group theme-lab-section">
        <div className="theme-lab-heading"><div><span className="settings-group-title">Theme Lab</span><p>Choose a theme made for this device.</p></div><span className="theme-device-badge">{isDesktop ? "DESKTOP" : "MOBILE"}</span></div>
        <div className="theme-grid">
          {availableThemes.map(theme => <button key={theme.id} className={`theme-card ${settings.themeLab === theme.id ? "active" : ""}`} onClick={() => selectTheme(theme.id)}>
            <span className={`theme-preview theme-preview-${theme.id}`} />
            <span className="theme-card-copy"><b>{theme.name}</b><small>{theme.detail}</small></span>
            {settings.themeLab === theme.id && <span className="theme-check">✓</span>}
          </button>)}
        </div>
      </section>

      <section className="settings-group"><span className="settings-group-title">Appearance</span>
        <div className="segmented"><button className={settings.theme === "light" ? "active" : ""} onClick={() => set("theme", "light")}>Light</button><button className={settings.theme === "system" ? "active" : ""} onClick={() => set("theme", "system")}>System</button><button className={settings.theme === "dark" ? "active" : ""} onClick={() => set("theme", "dark")}>Dark</button></div>
        <SettingRow title="Color inversion" detail="Invert page colors for accessibility." on={settings.invert} toggle={() => set("invert", !settings.invert)} />
        <SettingRow title="High contrast" detail="Increase contrast between text, borders and surfaces." on={settings.highContrast} toggle={() => set("highContrast", !settings.highContrast)} />
        <SettingRow title="Grayscale" detail="Use a monochrome presentation." on={settings.grayscale} toggle={() => set("grayscale", !settings.grayscale)} />
        <SettingRow title="Warm tint" detail="Add a softer reading-friendly screen tint." on={settings.warmTint} toggle={() => set("warmTint", !settings.warmTint)} />
      </section>

      <section className="settings-group"><span className="settings-group-title">Accessibility</span>
        <SettingRow title="Narrator" detail="Double-click text to read it aloud." on={settings.narrator} toggle={() => set("narrator", !settings.narrator)} />
        <SettingRow title="Highlight links" detail="Make links easier to spot." on={settings.highlightLinks} toggle={() => set("highlightLinks", !settings.highlightLinks)} />
        <SettingRow title="Large text" detail="Increase readable text sizes across the site." on={settings.largeText} toggle={() => set("largeText", !settings.largeText)} />
        <SettingRow title="Wider text" detail="Relax paragraph measure for easier reading." on={settings.widerText} toggle={() => set("widerText", !settings.widerText)} />
        <SettingRow title="Focus mode" detail="Dim decorative surfaces and emphasise content." on={settings.focusMode} toggle={() => set("focusMode", !settings.focusMode)} />
        <SettingRow title="Reading guide" detail="Show a subtle horizontal reading guide." on={settings.readingGuide} toggle={() => set("readingGuide", !settings.readingGuide)} />
      </section>

      <section className="settings-group"><span className="settings-group-title">Motion & performance</span>
        <SettingRow title="Battery Saver" detail="Reduce visual effects and background work." on={settings.saver} toggle={() => set("saver", !settings.saver)} />
        <SettingRow title="Reduce Motion" detail="Prefer calmer transitions and animations." on={settings.reduceMotion} toggle={() => set("reduceMotion", !settings.reduceMotion)} />
        <SettingRow title="Compact layout" detail="Tighten spacing for a denser interface." on={settings.compact} toggle={() => set("compact", !settings.compact)} />
      </section>

      <section className="settings-group"><span className="settings-group-title">Interaction</span>
        <SettingRow title="Feedbacker" detail="Enable subtle click and hover feedback." on={settings.feedbacker} toggle={() => set("feedbacker", !settings.feedbacker)} />
        <SettingRow title="Cursor ring" detail="Add a small focus ring around the pointer." on={settings.cursorRing} toggle={() => set("cursorRing", !settings.cursorRing)} />
      </section>

      <section className="settings-group"><span className="settings-group-title">Quick info</span>
        <div className="settings-info"><b>Theme</b><span>{themeLabel}</span></div>
        <div className="settings-info"><b>Theme Lab</b><span>{availableThemes.find(t => t.id === settings.themeLab)?.name}</span></div>
        <div className="settings-info"><b>Animation profile</b><span>{settings.reduceMotion || settings.saver ? "Calm" : "Full"}</span></div>
        <div className="settings-info"><b>Accessibility</b><span>{[settings.narrator,settings.largeText,settings.highContrast,settings.focusMode,settings.readingGuide].filter(Boolean).length} enhancements on</span></div>
        <button className="settings-reset" onClick={reset}>Reset all settings</button>
      </section>
    </aside>
  </>;
}

function SettingRow({ title, detail, on, toggle }: { title: string; detail: string; on: boolean; toggle: () => void }) {
  return <button className="setting-row" onClick={toggle} aria-pressed={on}><div><b>{title}</b><small>{detail}</small></div><span className={`switch ${on ? "on" : ""}`} aria-hidden="true"><i /></span></button>;
}
