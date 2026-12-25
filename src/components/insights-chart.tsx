"use client";

import { useState } from "react";

import { insightsKpis, insightsSeries } from "@/lib/content";

export function InsightsChart() {
  const [activeIdx, setActiveIdx] = useState(insightsSeries.points.length - 1);

  const width = 680;
  const height = 165;
  const padX = 16;
  const padTop = 18;
  const padBottom = 18;

  const points = insightsSeries.points;
  const maxVal = Math.max(...points.flatMap((p) => [p.primary, p.secondary])) * 1.1;

  const toX = (i: number) =>
    padX + (i / Math.max(1, points.length - 1)) * (width - padX * 2);
  const toY = (v: number) =>
    height - padBottom - (v / maxVal) * (height - padTop - padBottom);

  const buildSmoothPath = (vals: number[]) => {
    const coords = vals.map((v, i) => ({ x: toX(i), y: toY(v) }));
    if (coords.length < 2) return "";
    let d = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const p0 = coords[i];
      const p1 = coords[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const primaryPath = buildSmoothPath(points.map((p) => p.primary));
  const secondaryPath = buildSmoothPath(points.map((p) => p.secondary));
  const activePoint = points[activeIdx];
  const activeX = toX(activeIdx);

  return (
    <section id="insights" className="section-band defer-render scroll-mt-16">
      <div className="section-header-bar flex items-center justify-between">
        <h2 className="section-heading">Insights</h2>
        <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
          {insightsSeries.rangeLabel}
        </span>
      </div>

      {/* 4-column Linear KPI strip */}
      <div className="grid grid-cols-2 divide-y divide-[var(--border)] border-b border-[var(--border)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {insightsKpis.map((kpi) => (
          <div key={kpi.label} className="px-4 py-3.5">
            <p className="text-[11px] font-medium text-[var(--muted-foreground)]">
              {kpi.label}
            </p>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-[20px] font-bold tracking-tight text-[var(--foreground)]">
                {kpi.value}
              </span>
              <span
                className={`font-mono text-[10.5px] font-semibold ${
                  kpi.positive ? "text-[#4AB765]" : "text-[#FF4D93]"
                }`}
              >
                {kpi.positive ? "↗" : "↘"} {kpi.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Dual-Line SVG Chart (#FE5100 Orange & #269CEF Blue) */}
      <div className="px-4 pb-4 pt-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-4 text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-[2.5px] w-3 rounded bg-[#FE5100]" />
              Organic reach ({activePoint.primary}k)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-[2.5px] w-3 rounded bg-[#269CEF]" />
              Campaign views ({activePoint.secondary}k)
            </span>
          </div>

          <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
            {insightsSeries.bestLabel}{" "}
            <strong className="font-semibold text-[#FFCC1C]">
              {insightsSeries.bestValue}
            </strong>
          </span>
        </div>

        <div className="relative">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-[155px] w-full overflow-visible"
            role="img"
            aria-label="Compounding reach and campaign views chart"
          >
            {[0.25, 0.5, 0.75].map((ratio) => {
              const y = padTop + ratio * (height - padTop - padBottom);
              return (
                <line
                  key={ratio}
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke="var(--border)"
                  strokeDasharray="3 4"
                />
              );
            })}

            <line
              x1={activeX}
              x2={activeX}
              y1={padTop}
              y2={height - padBottom}
              stroke="var(--border-strong)"
              strokeDasharray="2 3"
            />

            <path
              d={secondaryPath}
              fill="none"
              stroke="#269CEF"
              strokeWidth="1.85"
              strokeLinecap="round"
            />

            <path
              d={primaryPath}
              fill="none"
              stroke="#FE5100"
              strokeWidth="2.1"
              strokeLinecap="round"
            />

            <circle
              cx={activeX}
              cy={toY(activePoint.secondary)}
              r="3.8"
              fill="#269CEF"
              stroke="var(--background)"
              strokeWidth="1.5"
            />
            <circle
              cx={activeX}
              cy={toY(activePoint.primary)}
              r="4"
              fill="#FE5100"
              stroke="var(--background)"
              strokeWidth="1.5"
            />

            {points.map((pt, i) => {
              const segW = (width - padX * 2) / points.length;
              return (
                <rect
                  key={pt.label}
                  x={toX(i) - segW / 2}
                  y={0}
                  width={segW}
                  height={height}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setActiveIdx(i)}
                  onClick={() => setActiveIdx(i)}
                />
              );
            })}
          </svg>

          <div className="mt-1 flex items-center justify-between px-2 font-mono text-[10px] text-[var(--muted-foreground)]">
            {points.map((pt, i) => (
              <button
                key={pt.label}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`transition-colors ${
                  i === activeIdx
                    ? "font-semibold text-[#FE5100]"
                    : "hover:text-[var(--foreground)]"
                }`}
              >
                {pt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
