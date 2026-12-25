"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { site } from "@/lib/content";

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type ApiResponse = {
  username: string;
  total: number;
  days: ContributionDay[];
  live: boolean;
};

type Block = "s" | "p" | "d";

type PeriodicCell = {
  index: number; // atomic number = week of the year
  row: number; // 1..5
  col: number; // 1..18
  block: Block;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  dateLabel: string;
  future: boolean;
};

// Block colours from the sticker palette; levels are tints of each.
const BLOCK_COLOR: Record<Block, string> = {
  s: "#269CEF",
  d: "#FE5100",
  p: "#4AB765",
};
const BLOCK_NAME: Record<Block, string> = { s: "s-block", d: "d-block", p: "p-block" };
const LEVEL_MIX = [0, 28, 52, 76, 100];

function cellColor(block: Block, level: number) {
  if (level === 0) return "var(--heatmap-level-0)";
  return `color-mix(in srgb, ${BLOCK_COLOR[block]} ${LEVEL_MIX[level]}%, var(--paper))`;
}

// Periods 1–5 of the real table, in atomic-number order: H (1) … Xe (54).
// 54 elements ≥ 53 weeks, so element N is week N of the year.
const PERIODIC_SLOTS: { row: number; col: number; block: Block }[] = (() => {
  const slots: { row: number; col: number; block: Block }[] = [];
  for (let row = 1; row <= 5; row++) {
    for (let col = 1; col <= 18; col++) {
      if (row === 1 && col > 1 && col < 18) continue;
      if ((row === 2 || row === 3) && col > 2 && col < 13) continue;
      const block: Block = col <= 2 || (row === 1 && col === 18) ? "s" : col <= 12 ? "d" : "p";
      slots.push({ row, col, block });
    }
  }
  return slots;
})();

function formatShortDate(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function levelFromBucket(count: number, maxCount: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  const ratio = count / Math.max(1, maxCount);
  if (ratio <= 0.22) return 1;
  if (ratio <= 0.48) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

// Placeholder until the API answers: no real dates, so server and client match.
function fallbackDays(): ContributionDay[] {
  const days: ContributionDay[] = [];
  for (let i = 0; i < 365; i++) {
    const hash = Math.sin(i * 12.9898 + 41.2) * 43758.5453;
    const frac = hash - Math.floor(hash);
    const count = frac < 0.35 ? 0 : Math.floor(frac * 14);
    days.push({ date: "", count, level: 0 });
  }
  return days;
}

export function ActivityHeatmap() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [hovered, setHovered] = useState<PeriodicCell | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Sits well below the fold: wait until the visitor scrolls near before fetching.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let active = true;

    const load = () => {
      fetch("/api/github-contributions")
        .then((r) => (r.ok ? r.json() : null))
        .then((json: ApiResponse | null) => {
          if (active && json && json.days.length > 0) {
            setData(json);
          }
        })
        .catch(() => {
          // Keep graceful fallback
        });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        load();
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => {
      active = false;
      io.disconnect();
    };
  }, []);

  const { cells, totalCommits, isLive } = useMemo(() => {
    const days = data?.days.length ? data.days : fallbackDays();
    const total =
      data?.total ??
      days.reduce((sum, d) => sum + d.count, 0);

    // Week N (Jan 1–7 is week 1) → element N.
    // Only read the clock once live data is in (client-only), so prerender stays static.
    const today = data ? new Date().toISOString().slice(0, 10) : "";
    const weeks: { count: number; start: string; end: string }[] = [];
    for (let i = 0; i < days.length; i += 7) {
      const slice = days.slice(i, i + 7);
      weeks.push({
        count: slice.reduce((acc, d) => acc + d.count, 0),
        start: slice[0].date,
        end: slice[slice.length - 1].date,
      });
    }

    const maxWeek = Math.max(...weeks.map((w) => w.count), 1);

    const mapped: PeriodicCell[] = PERIODIC_SLOTS.slice(0, weeks.length).map((slot, idx) => {
      const w = weeks[idx];
      const dateLabel = !w.start
        ? `Week ${idx + 1}`
        : w.start === w.end
          ? formatShortDate(w.start)
          : `${formatShortDate(w.start)} – ${formatShortDate(w.end)}`;
      return {
        index: idx + 1,
        ...slot,
        count: w.count,
        level: levelFromBucket(w.count, maxWeek),
        dateLabel,
        future: Boolean(w.start) && w.start > today,
      };
    });

    return {
      cells: mapped,
      totalCommits: total,
      isLive: Boolean(data?.live),
    };
  }, [data]);

  return (
    <section ref={sectionRef} id="github-activity" className="section-band defer-render scroll-mt-16 px-4 py-5 sm:px-6">
      {/* Header row */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="section-heading">GitHub Activity</h2>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#4AB765]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[#4AB765]">
            <span className="size-1.5 rounded-full bg-[#4AB765]" aria-hidden />
            {isLive ? "Live" : "Synced"}
          </span>
        </div>

        <a
          href={site.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] text-[var(--muted-foreground)] transition-colors hover:underline hover:underline-offset-2"
        >
          github.com/sndatarkar ↗
        </a>
      </div>

      {/* Zero-scroll 18-column Periodic Table Silhouette Grid */}
      <div
        className="grid w-full gap-[3px] sm:gap-1"
        style={{
          gridTemplateColumns: "repeat(18, minmax(0, 1fr))",
          gridTemplateRows: "repeat(5, minmax(0, 1fr))",
        }}
      >
        {/* Center Periodic Table Alcove (Rows 1–3, Cols 3–12): Live GitHub Readout */}
        <div
          style={{ gridColumn: "3 / 13", gridRow: "1 / 4" }}
          className="flex flex-col items-center justify-center rounded-[10px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-2 py-1.5 text-center"
        >
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            {hovered ? `Element #${hovered.index} · ${hovered.dateLabel}` : "Periodic Commit Table · @sndatarkar"}
          </p>
          <p className="mt-0.5 text-[15px] font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-[18px]">
            {hovered
              ? `${hovered.count} ${hovered.count === 1 ? "commit" : "commits"}`
              : `${totalCommits.toLocaleString()} commits`}
          </p>
          <p className="hidden font-mono text-[9.5px] text-[var(--muted-foreground)] sm:block">
            {hovered ? `Week ${hovered.index} · ${BLOCK_NAME[hovered.block]}` : "1 element = 1 week · Jan → Dec"}
          </p>
        </div>

        {/* One element per week */}
        {cells.map((cell) => {
          const isActive = hovered?.index === cell.index;
          const textTone =
            cell.level >= 3
              ? "text-[#0F1111]"
              : cell.level >= 1
                ? "text-[var(--ink)]"
                : "text-[var(--muted-foreground)]/50";

          return (
            <button
              key={cell.index}
              type="button"
              onMouseEnter={() => setHovered(cell)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(cell)}
              onBlur={() => setHovered(null)}
              style={{
                gridColumn: cell.col,
                gridRow: cell.row,
                backgroundColor: cellColor(cell.block, cell.level),
                opacity: cell.future ? 0.45 : undefined,
              }}
              title={`Element #${cell.index} · ${cell.dateLabel}: ${cell.count} commits`}
              aria-label={`${cell.dateLabel}: ${cell.count} commits`}
              className={`hm-cell ${textTone}${isActive ? " hm-cell-active" : ""}`}
            >
              {cell.count > 0 ? cell.count : ""}
            </button>
          );
        })}
      </div>

      {/* Minimal Footer Legend */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[var(--muted-foreground)]">
        <span>
          {totalCommits.toLocaleString()} GitHub contributions this year
        </span>

        <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
          {(["s", "d", "p"] as const).map((b) => (
            <span key={b} className="inline-flex items-center gap-1">
              <span>{b}</span>
              {[1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  className="inline-block size-2.5 rounded-[3px]"
                  style={{ backgroundColor: cellColor(b, lvl) }}
                />
              ))}
            </span>
          ))}
        </span>
      </div>
    </section>
  );
}
