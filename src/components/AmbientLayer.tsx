"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed decorative layers behind and above the page:
 * - a slowly drifting dot grid,
 * - an accent copy of that grid revealed in a circle around the cursor,
 * - a trailing cursor ring + dot (the ring grows over links and buttons, in CSS),
 * - a scroll-progress bar (driven purely by a CSS scroll timeline).
 *
 * The pointer position is written as --cx/--cy straight onto the three
 * elements that need it (once per animation frame), so moving the mouse
 * never re-renders React or restyles the rest of the page.
 * Touch devices and reduced-motion users get none of the cursor effects (CSS).
 */
export default function AmbientLayer() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const targets = [glowRef.current, ringRef.current, dotRef.current];
    let x = -600;
    let y = -600;
    let frame = 0;

    const paint = () => {
      frame = 0;
      for (const el of targets) {
        el?.style.setProperty("--cx", `${x}px`);
        el?.style.setProperty("--cy", `${y}px`);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      schedule();
    };
    const onLeave = () => {
      x = -600;
      y = -600;
      schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="ambient-grid" aria-hidden="true" />
      <div className="ambient-glow" ref={glowRef} aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        <div />
      </div>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
