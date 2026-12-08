"use client";

import { useEffect, useRef } from "react";

export function FrameGutters() {
  const litRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = litRef.current;
    if (!el) return;

    const handleMove = (event: PointerEvent) => {
      el.style.setProperty("--mx", `${event.clientX}px`);
      el.style.setProperty("--my", `${event.clientY}px`);
    };

    const handleLeave = () => {
      el.style.setProperty("--mx", "-999px");
      el.style.setProperty("--my", "-999px");
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <>
      <div className="frame-gutter-dots" aria-hidden />
      <div ref={litRef} className="frame-gutter-dots-lit" aria-hidden />
    </>
  );
}
