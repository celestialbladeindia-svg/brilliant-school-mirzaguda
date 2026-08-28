"use client";

import { useEffect } from "react";

export default function ThemeLabBridge() {
  useEffect(() => {
    const rename = () => {
      const card = document.querySelector<HTMLButtonElement>(
        ".theme-card .theme-preview-cyber"
      )?.closest(".theme-card");
      if (!card) return;
      const title = card.querySelector<HTMLElement>(".theme-card-copy b");
      const detail = card.querySelector<HTMLElement>(".theme-card-copy small");
      if (title) title.textContent = "OMNIVERSE";
      if (detail) detail.textContent = "Cosmic glass · reality-interface aesthetic";
      card.setAttribute("aria-label", "Omniverse theme");
      card.dataset.omniverseTheme = "true";
    };

    rename();
    const observer = new MutationObserver(rename);
    observer.observe(document.body, { subtree: true, childList: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
