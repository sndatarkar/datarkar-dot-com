"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export type CycleItem = { label: string; icon: ReactNode };

/**
 * Pill button that steps through `items` on each click. Icon and label
 * cross-fade, and the pill's width animates to fit the visible label
 * (every label is measured once, re-measured when the web font swaps in).
 * `every` (ms) auto-advances it; off under reduced motion.
 */
export function CycleChip({
  items,
  hint,
  onChange,
  every,
}: {
  items: readonly CycleItem[];
  hint: string;
  onChange?: (index: number) => void;
  every?: number;
}) {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const advance = useCallback(() => {
    const i = (indexRef.current + 1) % items.length;
    indexRef.current = i;
    setIndex(i);
    onChange?.(i);
  }, [items.length, onChange]);

  useEffect(() => {
    if (!every || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = buttonRef.current;
    if (!el) return;

    let id: ReturnType<typeof setInterval> | null = null;
    let inView = false;

    const sync = () => {
      const shouldRun = inView && !document.hidden;
      if (shouldRun && !id) {
        id = setInterval(advance, every);
      } else if (!shouldRun && id) {
        clearInterval(id);
        id = null;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { rootMargin: "100px" },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      if (id) clearInterval(id);
    };
  }, [every, advance]);
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const [widths, setWidths] = useState<number[] | null>(null);

  useEffect(() => {
    const els = refs.current.filter((el): el is HTMLSpanElement => el !== null);
    const ro = new ResizeObserver(() => setWidths(els.map((el) => el.offsetWidth)));
    els.forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [items]);

  const current = items[index];
  const next = items[(index + 1) % items.length];

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={advance}
      aria-label={`${current.label}. ${hint}: ${next.label}`}
      className="pn-btn-secondary gap-1.5 rounded-full py-0.5 pl-0.5 pr-3 align-middle text-[var(--foreground)]"
    >
      <span className="grid size-6 shrink-0" aria-hidden>
        {items.map((item, i) => (
          <span key={item.label} data-active={i === index} className="cover-morph-item col-start-1 row-start-1 size-6">
            {item.icon}
          </span>
        ))}
      </span>
      <span
        aria-live="polite"
        className="relative block h-5 overflow-hidden text-left font-display text-[16px] leading-5"
        style={{
          width: widths ? widths[index] : undefined,
          transition: "width 320ms cubic-bezier(0.32, 0.72, 0, 1)",
        }}
      >
        {items.map((item, i) => (
          <span
            key={item.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-active={i === index}
            className={`cover-morph-item whitespace-nowrap ${
              widths || i !== 0 ? "absolute left-0 top-0" : ""
            }`}
          >
            {item.label}
          </span>
        ))}
      </span>
    </button>
  );
}
