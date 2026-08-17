"use client";

import { useEffect, useState } from "react";

export default function BootSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 2800);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="boot-splash" role="status" aria-label="Starting Brilliant School website">
      <div className="boot-grid" aria-hidden="true" />
      <div className="boot-orbit orbit-one" aria-hidden="true" />
      <div className="boot-orbit orbit-two" aria-hidden="true" />
      <div className="boot-core">
        <div className="boot-logo-wrap">
          <img src="/Logo-NoBG.png" alt="" className="boot-logo" />
          <span className="boot-ring ring-a" />
          <span className="boot-ring ring-b" />
        </div>
        <div className="boot-wordmark">BRILLIANT SCHOOL</div>
        <div className="boot-subtitle">MIRZAGUDA · PUBLIC WEBSITE</div>
        <div className="boot-progress" aria-hidden="true"><span /></div>
      </div>
    </div>
  );
}
