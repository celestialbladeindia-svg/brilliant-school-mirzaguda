"use client";

import { useEffect } from "react";

export default function ThemeLabBridge() {
  useEffect(() => {
    const rename = () => {
      const card = document.querySelector<HTMLElement>(".theme-preview-cyber")?.closest(".theme-card");
      if (!card) return;
      const title = card.querySelector<HTMLElement>(".theme-card-copy b");
      const detail = card.querySelector<HTMLElement>(".theme-card-copy small");
      if (title) title.textContent = "OMNIVERSE";
      if (detail) detail.textContent = "Cosmic glass · reality-interface aesthetic";
      card.setAttribute("aria-label", "Omniverse theme");
      card.setAttribute("data-omniverse-theme", "true");
    };
    rename();
    const observer = new MutationObserver(rename);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
