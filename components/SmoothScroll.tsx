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
