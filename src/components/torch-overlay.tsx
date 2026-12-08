"use client";

import * as React from "react";

import { useTheme } from "@/components/theme-provider";
import { warmNow } from "@/lib/torch/warm-now";

/**
 * Full-screen darkness for the "torch" (Diya Lamp) mode, ported from
 * Shubham Datarkar's reference site. A pitch-black sheet is masked so a warm
 * (or daytime cool-blue) spotlight opens around the cursor — the diya IS the
 * cursor. Flicking the cursor fast blows the flame out; bring the diya over
 * the glowing Flame beacon (`data-torch-relight`) in the top bar to relight.
 */

const AT_CURSOR = "var(--tx) var(--ty)";
const litHole = (at: string) =>
  `radial-gradient(circle 155px at ${at}, transparent 0%, transparent 28%, #000 72%)`;
const emberHole = (at: string) =>
  `radial-gradient(circle 80px at ${at}, transparent 0%, transparent 22%, #000 82%)`;

const EXTINGUISH_SPEED = 6;
const EXTINGUISH_MIN_DIST = 60;

type Palette = {
  auraStrong: string;
  auraSoft: string;
  flameOuter: string;
  flameInner: string;
  glow: string;
  trail: string;
};

const WARM: Palette = {
  auraStrong: "rgba(254, 81, 0, 0.30)",
  auraSoft: "rgba(255, 204, 28, 0.10)",
  flameOuter: "#FFCC1C",
  flameInner: "#FFF6D1",
  glow: "rgba(254, 81, 0, 0.92)",
  trail: "rgba(254, 81, 0, 0.12)",
};

const COOL: Palette = {
  auraStrong: "rgba(38, 156, 239, 0.32)",
  auraSoft: "rgba(38, 156, 239, 0.10)",
  flameOuter: "#269CEF",
  flameInner: "#E0F2FE",
  glow: "rgba(38, 156, 239, 0.92)",
  trail: "rgba(38, 156, 239, 0.12)",
};

const emptySubscribe = () => () => {};

function DiyaMark({ lit }: { lit: boolean }) {
  return (
    <>
      {lit && <div aria-hidden className="diya-aura" />}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        className="diya-mark"
        aria-hidden
      >
        <ellipse cx="20" cy="31" rx="12" ry="4" fill="#a8641e" />
        <path d="M8 30 Q20 22 32 30 Q20 35 8 30Z" fill="#c8802a" />
        {lit ? (
          <g className="diya-flame">
            <path
              d="M20 6 C24 12 26 16 20 22 C14 16 16 12 20 6Z"
              fill="var(--flame-outer)"
            />
            <path
              className="diya-jyoti"
              d="M20 11 C22 15 22 18 20 21 C18 18 18 15 20 11Z"
              fill="var(--flame-inner)"
            />
          </g>
        ) : (
          <>
            <circle
              className="diya-ember"
              cx="20"
              cy="24"
              r="2.4"
              fill="#FE5100"
            />
            <path
              className="diya-smoke"
              d="M20 22 C22 18 18 16 20 12"
              fill="none"
              stroke="rgba(242,242,242,0.4)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </>
  );
}

export function TorchOverlay() {
  const { theme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const ref = React.useRef<HTMLDivElement>(null);
  const posRef = React.useRef({ x: -1000, y: -1000, t: 0 });
  const [lit, setLit] = React.useState(true);
  const litRef = React.useRef(true);

  React.useEffect(() => {
    litRef.current = lit;
  }, [lit]);

  const torch = theme === "torch";

  // Fall back to dark on touch-only devices where cursor + hover don't exist.
  React.useEffect(() => {
    if (!mounted || !torch) return;
    if (window.matchMedia("(hover: none)").matches) {
      setTheme("dark");
    }
  }, [mounted, torch, setTheme]);

  // Seed initial cursor position when entering torch mode
  React.useEffect(() => {
    if (!torch) return;
    const el = ref.current;
    if (!el) return;
    const { x, y } = posRef.current;
    if (x > -500 && y > -500) {
      el.style.setProperty("--tx", `${x}px`);
      el.style.setProperty("--ty", `${y}px`);
    } else {
      el.style.setProperty("--tx", `${window.innerWidth / 2}px`);
      el.style.setProperty("--ty", `${window.innerHeight / 3}px`);
    }
  }, [torch]);

  // Track pointer position & velocity for flick-to-snuff / beacon-to-relight
  React.useEffect(() => {
    const move = (e: PointerEvent) => {
      const prev = posRef.current;
      const dt = prev.t ? e.timeStamp - prev.t : 0;
      const dist = Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
      posRef.current = { x: e.clientX, y: e.clientY, t: e.timeStamp };

      const el = ref.current;
      if (el) {
        el.style.setProperty("--tx", `${e.clientX}px`);
        el.style.setProperty("--ty", `${e.clientY}px`);
      }

      if (
        litRef.current &&
        dt > 0 &&
        dist > EXTINGUISH_MIN_DIST &&
        dist / dt > EXTINGUISH_SPEED
      ) {
        litRef.current = false;
        setLit(false);
        return;
      }

      if (!litRef.current) {
        const under = document.elementFromPoint(e.clientX, e.clientY);
        if (under?.closest("[data-torch-relight]")) {
          litRef.current = true;
          setLit(true);
        }
      }
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  if (!mounted || !torch) return null;

  const p = warmNow() ? WARM : COOL;
  const mask = (lit ? litHole : emberHole)(AT_CURSOR);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{
        ["--tx" as string]: "50vw",
        ["--ty" as string]: "30vh",
        ["--aura-strong" as string]: p.auraStrong,
        ["--aura-soft" as string]: p.auraSoft,
        ["--flame-outer" as string]: p.flameOuter,
        ["--flame-inner" as string]: p.flameInner,
        ["--diya-glow" as string]: p.glow,
        ["--trail-color" as string]: p.trail,
      }}
    >
      {/* Darkness sheet with spotlight mask */}
      <div
        className="absolute inset-0"
        style={{
          background: "#000000",
          WebkitMaskImage: mask,
          maskImage: mask,
          WebkitMaskComposite: "source-in",
          maskComposite: "intersect",
        }}
      />

      {/* Subtle lagging warmth trail */}
      {lit && (
        <div
          aria-hidden
          className="diya-trail"
          style={{ left: "var(--tx)", top: "var(--ty)" }}
        />
      )}

      {/* Diya cursor */}
      <div style={{ position: "absolute", left: "var(--tx)", top: "var(--ty)" }}>
        <DiyaMark lit={lit} />
      </div>
    </div>
  );
}
