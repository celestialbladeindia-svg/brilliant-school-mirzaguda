"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    const animateScroll = (targetY: number) => {
      const startY = window.scrollY;
      const delta = targetY - startY;
      const duration = Math.min(1100, Math.max(520, Math.abs(delta) * 0.8));
      const start = performance.now();

      const frame = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);
        window.scrollTo(0, startY + delta * eased);
        if (progress < 1) requestAnimationFrame(frame);
      };

      requestAnimationFrame(frame);
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!link) return;
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const section = document.querySelector(href) as HTMLElement | null;
      if (!section) return;

      event.preventDefault();
      const navOffset = 88;
      const top = Math.max(0, section.getBoundingClientRect().top + window.scrollY - navOffset);
      history.pushState(null, "", href);

      document.querySelectorAll<HTMLElement>(".section-scroll-active").forEach((el) => el.classList.remove("section-scroll-active"));
      section.classList.remove("section-scroll-active");
      void section.offsetWidth;
      section.classList.add("section-scroll-active");
      window.setTimeout(() => section.classList.remove("section-scroll-active"), 1150);

      animateScroll(top);
    };

    const useUploadedLogo = () => {
      document.querySelectorAll<HTMLImageElement>('img[src="/logo.svg"]').forEach((img) => {
        img.src = "/photo.jpg";
      });
    };

    const useUploadedGalleryImages = () => {
      const style = document.createElement("style");
      style.id = "uploaded-gallery-images";
      style.textContent = `
        .gallery-card { background-size: cover !important; background-position: center !important; }
        .gallery-one { background-image: url('/Campus.jpg') !important; }
        .gallery-two { background-image: url('/BlueDayCelebration.jpg') !important; }
        .gallery-three { background-image: url('/ActivitiesKarate.jpg') !important; }
        .gallery-four { background-image: url('/Sports.jpg') !important; }
        .gallery-one:before, .gallery-two:before, .gallery-three:before, .gallery-four:before {
          background: linear-gradient(transparent 25%, rgba(5,20,38,.78)) !important;
        }
      `;
      document.head.appendChild(style);
    };

    document.addEventListener("click", handleClick);
    useUploadedLogo();
    useUploadedGalleryImages();
    return () => {
      document.removeEventListener("click", handleClick);
      document.getElementById("uploaded-gallery-images")?.remove();
    };
  }, []);

  return null;
}
