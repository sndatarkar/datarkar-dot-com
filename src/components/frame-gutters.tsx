"use client";

import { useEffect, useRef } from "react";

export function FrameGutters() {
  const litRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = litRef.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;

    let rafId = 0;
    let x = -999;
    let y = -999;

    const flush = () => {
      rafId = 0;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };

    const handleMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!rafId) rafId = requestAnimationFrame(flush);
    };

    const handleLeave = () => {
      x = -999;
      y = -999;
      if (!rafId) rafId = requestAnimationFrame(flush);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="frame-gutter-dots" aria-hidden />
      <div ref={litRef} className="frame-gutter-dots-lit" aria-hidden />
    </>
  );
}
