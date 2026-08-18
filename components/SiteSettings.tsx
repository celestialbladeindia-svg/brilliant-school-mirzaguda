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
    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("dblclick", speak);
    };
  }, [settings, isDesktop]);

  const themeLabel = useMemo(() => settings.theme === "system" ? "System" : settings.theme === "light" ? "Light" : "Dark", [settings.theme]);
  const availableThemes = isDesktop ? desktopThemes : mobileThemes;
  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => setSettings(prev => ({ ...prev, [key]: value }));
  const reset = () => setSettings(defaults);
  const selectTheme = (theme: Theme) => set("themeLab", theme);

  useEffect(() => {
    const allowed = (isDesktop ? desktopThemes : mobileThemes).some(theme => theme.id === settings.themeLab);
    if (!allowed) set("themeLab", isDesktop ? "brilliant" : "ios");
  }, [isDesktop]);

  return <>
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
        <div className="settings-info"><b>Accessibility</b><span>{[settings.narrator,settings.largeText,settings.highContrast,settings.focusMode].filter(Boolean).length} enhancements on</span></div>
        <button className="settings-reset" onClick={reset}>Reset all settings</button>
      </section>
    </aside>
  </>;
}

function SettingRow({ title, detail, on, toggle }: { title: string; detail: string; on: boolean; toggle: () => void }) {
  return <button className="setting-row" onClick={toggle}><div><b>{title}</b><small>{detail}</small></div><span className={`switch ${on ? "on" : ""}`} aria-hidden="true"><i /></span></button>;
}
