"use client";

import { useEffect } from "react";

/**
 * The two fixed background layers from the source site: an 80px technical grid
 * masked to fade at the edges, and a soft 600px glow that follows the cursor.
 * Both sit at z-index -1 and are purely decorative.
 */
export function Backdrop() {
  useEffect(() => {
    // Skip the cursor glow for touch input and for reduced-motion users.
    const fine = window.matchMedia("(pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || still) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const root = document.documentElement;
        root.style.setProperty("--mouse-x", `${e.clientX}px`);
        root.style.setProperty("--mouse-y", `${e.clientY}px`);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="bg-grid" aria-hidden />
      <div className="mouse-glow" aria-hidden />
    </>
  );
}
