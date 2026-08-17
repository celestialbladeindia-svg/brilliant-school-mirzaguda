"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const TRANSITION_MS = 420;

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "cover" | "reveal">("idle");
  const pendingPath = useRef<string | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      if (link.target === "_blank" || link.hasAttribute("download") || link.dataset.noTransition === "true") return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      if (url.hash && url.pathname === window.location.pathname) return;

      event.preventDefault();
      pendingPath.current = `${url.pathname}${url.search}`;
      setPhase("cover");
      window.setTimeout(() => router.push(url.href), 180);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    if (!pendingPath.current) return;
    if (`${pathname}${window.location.search}` !== pendingPath.current) return;
    pendingPath.current = null;
    setPhase("reveal");
    timer.current = window.setTimeout(() => setPhase("idle"), TRANSITION_MS);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [pathname]);

  return (
    <div className={`page-transition page-transition-${phase}`} aria-hidden="true">
      <div className="page-transition-sweep" />
      <div className="page-transition-core">
        <img src="/Logo-NoBG.png" alt="" />
        <span>BRILLIANT SCHOOL</span>
        <small>MIRZAGUDA</small>
      </div>
    </div>
  );
}
