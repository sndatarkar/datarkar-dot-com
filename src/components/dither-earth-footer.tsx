"use client";

import { useEffect, useRef } from "react";

import { useTheme } from "@/components/theme-provider";

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export function DitherEarthFooter() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cols = 190;
    const rows = 68;
    const scale = 4;
    canvas.width = cols * scale;
    canvas.height = rows * scale;

    let rafId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) * 0.00035;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const isDark = theme !== "light";
      const cx = cols * 0.5;
      const cy = rows * 1.48;
      const radius = rows * 1.32;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const dx = (x - cx) / (cols * 0.44);
          const dy = (y - cy) / radius;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist > 1.03) continue;

          const rim = Math.max(0, 1 - Math.abs(dist - 0.96) * 9);
          const nx = dx;
          const ny = dy;
          const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));

          const lon = Math.atan2(nx, nz) + t;
          const lat = Math.asin(Math.max(-1, Math.min(1, ny)));

          const continent =
            Math.sin(lon * 2.4 + Math.cos(lat * 3.1) * 1.4) *
              Math.cos(lat * 2.7 - 0.3) +
            Math.sin(lon * 5.2 - lat * 4.1) * 0.35;

          const light = Math.max(0, nx * -0.15 + ny * -0.72 + nz * 0.65);
          const intensity = Math.min(1, light * 0.85 + rim * 0.95);

          const threshold = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;
          if (intensity < threshold * 0.92) continue;

          const isLand = continent > 0.22;
          let color: string;

          if (rim > 0.45) {
            color = isDark ? "#FFCC1C" : "#FE5100";
          } else if (isLand && intensity > 0.48) {
            color = isDark ? "#FE5100" : "#FE5100";
          } else if (intensity > 0.65) {
            color = isDark ? "#269CEF" : "#269CEF";
          } else if (intensity > 0.38) {
            color = isDark ? "#4AB765" : "#4AB765";
          } else {
            color = isDark ? "#1A1D24" : "#969ba6";
          }

          ctx.fillStyle = color;
          ctx.fillRect(x * scale, y * scale, scale - 1, scale - 1);
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      draw(start);
    } else {
      rafId = requestAnimationFrame(draw);
    }

    return () => cancelAnimationFrame(rafId);
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="h-[145px] w-full object-cover object-top select-none sm:h-[170px]"
    />
  );
}
