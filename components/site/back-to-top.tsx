"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Back-to-top control. Appears once the reader is far enough down that
 * scrolling back would be tedious, and stays out of the way until then.
 *
 * Uses smooth scrolling unless the reader prefers reduced motion, in which
 * case it jumps.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed bottom-6 right-6 z-nav flex h-11 w-11 items-center justify-center",
        "border border-line/20 bg-base/85 text-dim backdrop-blur-md",
        "transition-all duration-300 ease-standard",
        "hover:border-line/40 hover:text-fg",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 19V5M5 12l7-7 7 7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
