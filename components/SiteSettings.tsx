"use client";

import { useEffect, useMemo, useState } from "react";

const defaults = { theme: "system", invert: false, saver: false, narrator: false, feedbacker: true, reduceMotion: false };

export default function SiteSettings() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(defaults);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("brilliant-site-settings");
      if (stored) setSettings({ ...defaults, ...JSON.parse(stored) });
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem("brilliant-site-settings", JSON.stringify(settings));
    const root = document.documentElement;
    root.dataset.theme = settings.theme;
    root.classList.toggle("settings-invert", settings.invert);
    root.classList.toggle("settings-saver", settings.saver);
    root.classList.toggle("settings-reduced-motion", settings.reduceMotion);
    root.classList.toggle("settings-feedbacker", settings.feedbacker);

    const speak = (event: Event) => {
      if (!settings.narrator || !("speechSynthesis" in window)) return;
      const target = event.target as HTMLElement | null;
      const readable = target?.closest("h1,h2,h3,p,button,a,[aria-label]") as HTMLElement | null;
      if (!readable || readable.closest(".site-settings-panel")) return;
      const text = (readable.getAttribute("aria-label") || readable.textContent || "").replace(/\s+/g, " ").trim();
      if (!text || text.length > 220) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    };

    document.addEventListener("dblclick", speak);
    return () => document.removeEventListener("dblclick", speak);
  }, [settings]);

  const themeLabel = useMemo(() => settings.theme === "system" ? "System" : settings.theme === "light" ? "Light" : "Dark", [settings.theme]);
  const set = (key: keyof typeof defaults, value: boolean | string) => setSettings(prev => ({ ...prev, [key]: value }));

  return <>
    <button className="site-settings-trigger" aria-label="Open site settings" aria-expanded={open} onClick={() => setOpen(v => !v)}>
      <span className="settings-gear">⚙</span><span className="settings-trigger-label">Settings</span>
    </button>
    {open && <div className="settings-backdrop" onClick={() => setOpen(false)} />}
    <aside className={`site-settings-panel ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <div className="settings-header"><div><small>BRILLIANT SCHOOL</small><h2>Settings</h2></div><button onClick={() => setOpen(false)} aria-label="Close settings">×</button></div>
      <section className="settings-group"><span className="settings-group-title">Appearance</span>
        <div className="segmented"><button className={settings.theme === "light" ? "active" : ""} onClick={() => set("theme", "light")}>Light</button><button className={settings.theme === "system" ? "active" : ""} onClick={() => set("theme", "system")}>System</button><button className={settings.theme === "dark" ? "active" : ""} onClick={() => set("theme", "dark")}>Dark</button></div>
        <SettingRow title="Color inversion" detail="Invert page colors for accessibility." on={settings.invert} toggle={() => set("invert", !settings.invert)} />
        <SettingRow title="Battery Saver" detail="Reduce visual effects and background work." on={settings.saver} toggle={() => set("saver", !settings.saver)} />
      </section>
      <section className="settings-group"><span className="settings-group-title">Accessibility</span>
        <SettingRow title="Narrator" detail="Double-click text to read it aloud." on={settings.narrator} toggle={() => set("narrator", !settings.narrator)} />
        <SettingRow title="Feedbacker" detail="Enable subtle click and hover feedback." on={settings.feedbacker} toggle={() => set("feedbacker", !settings.feedbacker)} />
        <SettingRow title="Reduce Motion" detail="Prefer calmer transitions and animations." on={settings.reduceMotion} toggle={() => set("reduceMotion", !settings.reduceMotion)} />
      </section>
      <section className="settings-group"><span className="settings-group-title">Quick info</span><div className="settings-info"><b>Current theme</b><span>{themeLabel}</span></div><div className="settings-info"><b>Animation profile</b><span>{settings.reduceMotion || settings.saver ? "Calm" : "Full"}</span></div><div className="settings-info"><b>Narrator</b><span>{settings.narrator ? "Enabled" : "Off"}</span></div></section>
    </aside>
  </>;
}

function SettingRow({ title, detail, on, toggle }: { title: string; detail: string; on: boolean; toggle: () => void }) {
  return <button className="setting-row" onClick={toggle}><div><b>{title}</b><small>{detail}</small></div><span className={`switch ${on ? "on" : ""}`} aria-hidden="true"><i /></span></button>;
}
