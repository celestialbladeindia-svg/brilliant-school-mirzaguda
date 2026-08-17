"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "brilliant-school-boot-seen";

export default function BootSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem(SESSION_KEY);
    if (seen) {
      setVisible(false);
      return;
    }

    sessionStorage.setItem(SESSION_KEY, "1");
    const timer = window.setTimeout(() => setVisible(false), 1800);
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
          <img src="/logo.svg" alt="" className="boot-logo" />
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
