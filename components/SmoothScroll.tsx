"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const section = document.querySelector(href);
      if (!section) return;

      event.preventDefault();
      const navOffset = 92;
      const top = section.getBoundingClientRect().top + window.scrollY - navOffset;
      window.history.pushState(null, "", href);
      window.scrollTo({ top, behavior: "smooth" });
    };

    const useUploadedLogo = () => {
      document.querySelectorAll<HTMLImageElement>('img[src="/logo.svg"]').forEach((img) => {
        img.src = "/photo.jpg";
      });
    };

    document.addEventListener("click", handleClick);
    useUploadedLogo();
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
