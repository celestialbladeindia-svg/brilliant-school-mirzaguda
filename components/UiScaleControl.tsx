"use client";

import { useEffect, useState } from "react";

const MIN = 80;
const MAX = 120;

export default function UiScaleControl() {
  const [scale, setScale] = useState(100);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const saved = Number(localStorage.getItem("brilliant-ui-scale"));
    const next = Number.isFinite(saved) ? Math.min(MAX, Math.max(MIN, saved)) : 100;
    setScale(next);
    document.documentElement.style.setProperty("--ui-scale", String(next / 100));
    const sync = () => setSettingsOpen(Boolean(document.querySelector(".site-settings-panel.is-open")));
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
    sync();
    return () => observer.disconnect();
  }, []);

  const update = (value: number) => {
    const next = Math.min(MAX, Math.max(MIN, Math.round(value)));
    setScale(next);
    localStorage.setItem("brilliant-ui-scale", String(next));
    document.documentElement.style.setProperty("--ui-scale", String(next / 100));
  };

  const jumpTo = (selector: string) => document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" });

  if (!settingsOpen) return null;

  return (
    <div className="ui-scale-control" aria-label="Site control center">
      <div className="ui-control-center"><b>Control center</b><div><button type="button" onClick={() => jumpTo(".theme-lab-section")}>Themes</button><button type="button" onClick={() => jumpTo(".settings-group:nth-of-type(3)")}>Accessibility</button><a href="mailto:brilliantschoolm@gmail.com?subject=Brilliant%20School%20website%20feedback">Feedback</a></div></div>
      <div className="ui-scale-heading"><div><b>Interface size</b><small>Scale the entire site UI.</small></div><strong>{scale}%</strong></div>
      <div className="ui-scale-row">
        <button type="button" onClick={() => update(scale - 5)} aria-label="Decrease interface size">A−</button>
        <input aria-label="Interface size" type="range" min={MIN} max={MAX} step={5} value={scale} onChange={(event) => update(Number(event.target.value))} />
        <button type="button" onClick={() => update(scale + 5)} aria-label="Increase interface size">A+</button>
      </div>
      <button className="ui-scale-reset" type="button" onClick={() => update(100)}>Reset to 100%</button>
    </div>
  );
}
