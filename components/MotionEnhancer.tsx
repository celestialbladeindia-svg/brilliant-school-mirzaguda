"use client";

import { useEffect } from "react";

const selectors = [
  ".section > .container",
  ".facility-card",
  ".activity-row",
  ".achievement-stack article",
  ".achievement-feature",
  ".event-placeholder",
  ".gallery-card",
  ".contact-card",
  ".social-card",
  ".honors-home-card",
];

export default function MotionEnhancer() {
  useEffect(() => {
    document.documentElement.classList.add("motion-ready");

    const items = Array.from(document.querySelectorAll<HTMLElement>(selectors.join(",")));
    items.forEach((item, index) => {
      item.classList.add("reveal-on-scroll");
      item.style.setProperty("--reveal-delay", `${Math.min(index % 8, 7) * 55}ms`);
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("reveal-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return null;
}
