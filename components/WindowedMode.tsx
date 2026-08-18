"use client";

import { useEffect, useRef, useState } from "react";

type WindowItem = {
  id: number;
  title: string;
  href: string;
  x: number;
  y: number;
  width: number;
  height: number;
  maximized: boolean;
  minimized: boolean;
  z: number;
};

const desktopOnly = () => window.matchMedia("(min-width: 900px) and (pointer:fine)").matches;

export default function WindowedMode() {
  const [enabled, setEnabled] = useState(false);
  const [windows, setWindows] = useState<WindowItem[]>([]);
  const [top, setTop] = useState(10);
  const [isDesktop, setIsDesktop] = useState(false);
  const counter = useRef(0);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 900px) and (pointer:fine)");
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const open = (event: Event) => {
      const detail = (event as CustomEvent<{ href: string; title?: string }>).detail;
      if (!detail?.href || !desktopOnly()) return;
      const url = new URL(detail.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname.startsWith("/ADMINISTRATIVEHALL")) return;
      counter.current += 1;
      const id = counter.current;
      const z = top + 1;
      setTop(z);
      setWindows((current) => [...current, {
        id,
        title: detail.title || url.pathname.replace(/^\//, "") || "Home",
        href: `${url.pathname}${url.search}${url.hash}`,
        x: 80 + ((id - 1) % 4) * 28,
        y: 70 + ((id - 1) % 4) * 28,
        width: Math.min(980, Math.max(720, window.innerWidth - 180)),
        height: Math.min(720, Math.max(520, window.innerHeight - 150)),
        maximized: false,
        minimized: false,
        z,
      }]);
      setEnabled(true);
    };
    window.addEventListener("brilliant:open-window", open);
    return () => window.removeEventListener("brilliant:open-window", open);
  }, [top]);

  const patch = (id: number, changes: Partial<WindowItem>) => {
    setTop((value) => value + 1);
    setWindows((items) => items.map((item) => item.id === id ? { ...item, ...changes, z: top + 1 } : item));
  };

  const close = (id: number) => {
    setWindows((items) => items.filter((item) => item.id !== id));
    setEnabled(windows.length > 1);
  };

  const toggleMax = (id: number) => {
    setTop((value) => value + 1);
    setWindows((items) => items.map((item) => item.id === id ? { ...item, maximized: !item.maximized, minimized: false, z: top + 1 } : item));
  };

  if (!isDesktop) return null;

  return <>
    {enabled && windows.length > 0 && <div className="windowed-desktop-layer" aria-label="Windowed mode">
      {windows.map((item) => <article key={item.id} className={`school-window ${item.maximized ? "is-maximized" : ""} ${item.minimized ? "is-minimized" : ""}`} style={{ left: item.x, top: item.y, width: item.width, height: item.height, zIndex: item.z }} onMouseDown={() => patch(item.id, {})}>
        <header className="school-window-bar">
          <div className="school-window-controls">
            <button className="window-close" onClick={() => close(item.id)} aria-label="Close window">×</button>
            <button className="window-min" onClick={() => patch(item.id, { minimized: !item.minimized, maximized: false })} aria-label="Minimize window">−</button>
            <button className="window-max" onClick={() => toggleMax(item.id)} aria-label={item.maximized ? "Restore window" : "Maximize window"}>{item.maximized ? "❐" : "□"}</button>
          </div>
          <div className="school-window-title">{item.title}</div>
          <div className="school-window-actions"><button onClick={() => toggleMax(item.id)}>{item.maximized ? "Restore" : "Full screen"}</button></div>
        </header>
        {!item.minimized && <iframe className="school-window-frame" src={item.href} title={item.title} />}
      </article>)}
    </div>}
  </>;
}
