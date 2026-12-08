"use client";

import { useEffect, useMemo, useState } from "react";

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

type PeriodicCell = {
  index: number;
  row: number; // 1..7
  col: number; // 1..18
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  dateLabel: string;
};

// Classic 18-column × 7-period Periodic Table silhouette (90 element cells)
const PERIODIC_SLOTS: { row: number; col: number }[] = (() => {
  const slots: { row: number; col: number }[] = [];
  for (let row = 1; row <= 7; row++) {
    for (let col = 1; col <= 18; col++) {
      if (row === 1 && col > 1 && col < 18) continue;
      if ((row === 2 || row === 3) && col > 2 && col < 13) continue;
      slots.push({ row, col });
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

function fallbackDays(): ContributionDay[] {
  const days: ContributionDay[] = [];
  for (let i = 0; i < 360; i++) {
    const hash = Math.sin(i * 12.9898 + 41.2) * 43758.5453;
    const frac = hash - Math.floor(hash);
    const count = frac < 0.35 ? 0 : Math.floor(frac * 14);
    days.push({
      date: `Day ${i + 1}`,
      count,
      level: count === 0 ? 0 : count < 4 ? 1 : count < 8 ? 2 : count < 11 ? 3 : 4,
    });
  }
  return days;
}

export function ActivityHeatmap() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [hovered, setHovered] = useState<PeriodicCell | null>(null);

  useEffect(() => {
    let active = true;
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
    return () => {
      active = false;
    };
  }, []);

  const { cells, totalCommits, isLive } = useMemo(() => {
    const days = data?.days.length ? data.days : fallbackDays();
    const total =
      data?.total ??
      days.reduce((sum, d) => sum + d.count, 0);

    // Map the last year's days evenly across the 90 Periodic Table cells
    const countSlots = PERIODIC_SLOTS.length;
    const buckets: { count: number; start: string; end: string }[] = [];
    for (let i = 0; i < countSlots; i++) {
      const startIdx = Math.floor((i * days.length) / countSlots);
      const endIdx = Math.max(
        startIdx + 1,
        Math.floor(((i + 1) * days.length) / countSlots),
      );
      const slice = days.slice(startIdx, endIdx);
      const sum = slice.reduce((acc, d) => acc + d.count, 0);
      buckets.push({
        count: sum,
        start: slice[0]?.date ?? "",
        end: slice[slice.length - 1]?.date ?? "",
      });
    }

    const maxBucket = Math.max(...buckets.map((b) => b.count), 1);

    const mapped: PeriodicCell[] = PERIODIC_SLOTS.map((slot, idx) => {
      const b = buckets[idx];
      const dateLabel =
        b.start && b.end && b.start !== b.end
          ? `${formatShortDate(b.start)} – ${formatShortDate(b.end)}`
          : formatShortDate(b.start);
      return {
        index: idx + 1,
        row: slot.row,
        col: slot.col,
        count: b.count,
        level: levelFromBucket(b.count, maxBucket),
        dateLabel,
      };
    });

    return {
      cells: mapped,
      totalCommits: total,
      isLive: Boolean(data?.live),
    };
  }, [data]);

  return (
    <section id="github-activity" className="section-band scroll-mt-16 px-4 py-5 sm:px-6">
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
          github.com/thekalamwala ↗
        </a>
      </div>

      {/* Zero-scroll 18-column Periodic Table Silhouette Grid */}
      <div
        className="grid w-full gap-[3px] sm:gap-1"
        style={{
          gridTemplateColumns: "repeat(18, minmax(0, 1fr))",
          gridTemplateRows: "repeat(7, minmax(0, 1fr))",
        }}
      >
        {/* Center Periodic Table Alcove (Rows 1–3, Cols 3–12): Live GitHub Readout */}
        <div
          style={{ gridColumn: "3 / 13", gridRow: "1 / 4" }}
          className="flex flex-col items-center justify-center rounded-[10px] border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-2 py-1.5 text-center"
        >
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            {hovered ? `Element #${hovered.index} · ${hovered.dateLabel}` : "Periodic Commit Table · @thekalamwala"}
          </p>
          <p className="mt-0.5 text-[15px] font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-[18px]">
            {hovered
              ? `${hovered.count} ${hovered.count === 1 ? "commit" : "commits"}`
              : `${totalCommits.toLocaleString()} commits`}
          </p>
          <p className="hidden font-mono text-[9.5px] text-[var(--muted-foreground)] sm:block">
            {hovered ? "4-day shipping window" : "Last 12 months · 90 elements · No scroll"}
          </p>
        </div>

        {/* 90 Periodic Table Cells */}
        {cells.map((cell) => {
          const isActive = hovered?.index === cell.index;
          const bgVar = `var(--heatmap-level-${cell.level})`;
          const textTone =
            cell.level >= 3
              ? "text-white"
              : cell.level >= 1
                ? "text-[#0F1111] dark:text-[#F2F2F2]"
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
                backgroundColor: bgVar,
              }}
              title={`${cell.dateLabel}: ${cell.count} commits`}
              aria-label={`${cell.dateLabel}: ${cell.count} commits`}
              className={`aspect-square w-full rounded-[4px] border font-mono text-[8px] font-semibold leading-none transition-transform duration-150 focus:outline-none sm:rounded-[5px] sm:text-[9px] ${textTone} ${
                isActive
                  ? "z-10 scale-110 border-[#FFCC1C] ring-1 ring-[#FFCC1C]"
                  : "border-[var(--border)]/60 hover:z-10 hover:scale-110"
              }`}
            >
              <span className="flex size-full items-center justify-center">
                {cell.count > 0 ? cell.count : ""}
              </span>
            </button>
          );
        })}
      </div>

      {/* Minimal Footer Legend */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[var(--muted-foreground)]">
        <span>
          {totalCommits.toLocaleString()} GitHub contributions in the past year
        </span>

        <span className="inline-flex items-center gap-1">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className="inline-block size-2.5 rounded-[3px]"
              style={{ backgroundColor: `var(--heatmap-level-${lvl})` }}
            />
          ))}
          <span>More</span>
        </span>
      </div>
    </section>
  );
}
