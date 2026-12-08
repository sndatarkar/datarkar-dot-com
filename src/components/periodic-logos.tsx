"use client";

import { useMemo, useState } from "react";

import {
  LOGO_FAMILIES,
  logoElements,
  type LogoElement,
  type LogoFamily,
  type SurfaceMode,
} from "@/lib/logos";

const SURFACE_MODES: {
  id: SurfaceMode;
  label: string;
  swatch?: string;
}[] = [
  { id: "auto", label: "Auto" },
  { id: "obsidian", label: "Dark", swatch: "#0F1111" },
  { id: "paper", label: "Light", swatch: "#FFFFFF" },
  { id: "brand", label: "Brand", swatch: "#FE5100" },
];

function resolveSurfaceBg(element: LogoElement, surface: SurfaceMode): string {
  if (surface === "obsidian") return "#0F1111";
  if (surface === "paper") return "#FFFFFF";
  if (surface === "brand") return "#FE5100";
  return element.nativeBg;
}

function isLightHex(hex: string) {
  return hex.toUpperCase() === "#FFFFFF" || hex.toUpperCase() === "#F2F2F2";
}

function ElementTile({
  element,
  surface,
  isSelected,
  isHovered,
  bondRelation,
  dimmed,
  onSelect,
  onHover,
  className = "",
  stageHeightClass = "h-[92px]",
}: {
  element: LogoElement;
  surface: SurfaceMode;
  isSelected: boolean;
  isHovered: boolean;
  bondRelation: string | null;
  dimmed: boolean;
  onSelect: () => void;
  onHover: (id: string | null) => void;
  className?: string;
  stageHeightClass?: string;
}) {
  const stageBg = resolveSurfaceBg(element, surface);
  const lightStage = isLightHex(stageBg);

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={() => onHover(element.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(element.id)}
      onBlur={() => onHover(null)}
      aria-pressed={isSelected}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FE5100] ${
        isSelected
          ? "border-[#FE5100] bg-[var(--card)] ring-1 ring-[#FE5100]/45"
          : bondRelation
            ? "border-dashed border-[#269CEF] bg-[var(--card)]"
            : isHovered
              ? "border-[var(--border-strong)] bg-[var(--card)]"
              : "border-[var(--border)] bg-[var(--card-subtle)] hover:border-[var(--border-strong)]"
      } ${dimmed ? "opacity-35" : "opacity-100"} ${className}`}
    >
      {/* Top atomic bar */}
      <div className="flex items-center justify-between gap-1.5 px-2.5 pt-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-[var(--muted-foreground)]">
          <span
            className="size-1.5 rounded-full"
            style={{ backgroundColor: element.familyColor }}
            aria-hidden
          />
          <span>{element.isotope}</span>
        </span>

        {bondRelation ? (
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#269CEF]/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#269CEF]">
            {bondRelation}
          </span>
        ) : (
          <span
            className={`font-mono text-[10.5px] font-bold tracking-tight ${
              isSelected ? "text-[#FE5100]" : "text-[var(--foreground)]/85"
            }`}
          >
            {element.symbol}
          </span>
        )}
      </div>

      {/* True-proportion specimen stage */}
      <div className="px-2.5 py-2">
        <div
          style={{ backgroundColor: stageBg }}
          className={`relative flex w-full items-center justify-center overflow-hidden rounded-lg border transition-colors ${
            lightStage ? "border-black/10" : "border-white/10"
          } ${stageHeightClass}`}
        >
          {/* Subtle corner calibration ticks */}
          <span
            className={`pointer-events-none absolute left-1.5 top-1.5 size-1.5 border-l border-t ${
              lightStage ? "border-black/15" : "border-white/15"
            }`}
            aria-hidden
          />
          <span
            className={`pointer-events-none absolute bottom-1.5 right-1.5 size-1.5 border-b border-r ${
              lightStage ? "border-black/15" : "border-white/15"
            }`}
            aria-hidden
          />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={element.src}
            alt={`${element.name} — Shubham Datarkar`}
            loading="lazy"
            className={`object-contain transition-transform duration-200 group-hover:scale-[1.012] ${
              element.family === "lockup"
                ? "max-h-[34px] max-w-[86%]"
                : element.id === "sd-micro-dark"
                  ? "size-[46px]"
                  : element.id === "sd-botanical-seal"
                    ? "max-h-[158px] max-w-[82%]"
                    : "max-h-[68px] max-w-[74%]"
            }`}
          />
        </div>
      </div>

      {/* Bottom identity footer */}
      <div className="flex items-baseline justify-between gap-2 px-2.5 pb-2">
        <span className="truncate text-[11.5px] font-semibold text-[var(--foreground)]">
          {element.name}
        </span>
        <span className="shrink-0 font-mono text-[9.5px] text-[var(--muted-foreground)]">
          {element.ratio}
        </span>
      </div>
    </button>
  );
}

export function PeriodicLogosSection() {
  const [selectedId, setSelectedId] = useState<string>(logoElements[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeFamily, setActiveFamily] = useState<"all" | LogoFamily>("all");
  const [surface, setSurface] = useState<SurfaceMode>("auto");
  const [inspectorBg, setInspectorBg] = useState<string | null>(null);
  const [showGrid, setShowGrid] = useState(true);
  const [copiedPath, setCopiedPath] = useState(false);

  const selected = useMemo(
    () => logoElements.find((e) => e.id === selectedId) ?? logoElements[0],
    [selectedId],
  );

  // Active focal element for visual chemistry bond highlighting (hover takes priority)
  const focalId = hoveredId ?? selectedId;
  const focalElement = useMemo(
    () => logoElements.find((e) => e.id === focalId) ?? selected,
    [focalId, selected],
  );

  const bondMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const b of focalElement.bonds) {
      map.set(b.targetId, b.relation);
    }
    return map;
  }, [focalElement]);

  const byArea = useMemo(() => {
    return Object.fromEntries(logoElements.map((el) => [el.gridArea, el])) as Record<
      LogoElement["gridArea"],
      LogoElement
    >;
  }, []);

  const isDimmed = (el: LogoElement) => {
    if (activeFamily !== "all" && el.family !== activeFamily) return true;
    if (hoveredId && hoveredId !== el.id && !bondMap.has(el.id)) return true;
    return false;
  };

  const previewBg = inspectorBg ?? resolveSurfaceBg(selected, surface);
  const previewIsLight = isLightHex(previewBg);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setInspectorBg(null);
  };

  const handleCopyPath = () => {
    void navigator.clipboard?.writeText(selected.src);
    setCopiedPath(true);
    setTimeout(() => setCopiedPath(false), 1500);
  };

  const renderTile = (
    area: LogoElement["gridArea"],
    extraClass = "",
    stageHeightClass = "h-[92px]",
  ) => {
    const el = byArea[area];
    const relation = el.id === focalElement.id ? null : (bondMap.get(el.id) ?? null);
    return (
      <ElementTile
        key={el.id}
        element={el}
        surface={surface}
        isSelected={selectedId === el.id}
        isHovered={hoveredId === el.id}
        bondRelation={relation}
        dimmed={isDimmed(el)}
        onSelect={() => handleSelect(el.id)}
        onHover={setHoveredId}
        className={extraClass}
        stageHeightClass={stageHeightClass}
      />
    );
  };

  return (
    <section id="logos" className="section-band scroll-mt-16">
      {/* Header bar */}
      <div className="section-header-bar flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <h2 className="section-heading">My Logos</h2>
          <span className="rounded-md border border-[#FE5100]/35 bg-[#FE5100]/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#FE5100]">
            Element 95 · Sd
          </span>
        </div>
        <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
          Hover to reveal brand bonds · Click to inspect
        </span>
      </div>

      {/* Discovery & Surface Reactivity Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border)] px-4 py-2.5 sm:px-5">
        {/* Family Classification Pills */}
        <div className="flex flex-wrap items-center gap-1">
          {LOGO_FAMILIES.map((fam) => {
            const active = activeFamily === fam.id;
            return (
              <button
                key={fam.id}
                type="button"
                onClick={() => setActiveFamily(fam.id)}
                className={`inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[11.5px] font-medium transition-colors ${
                  active
                    ? "border border-[var(--border-strong)] bg-[var(--card)] text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)]"
                }`}
              >
                {fam.id !== "all" && (
                  <span
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: fam.color }}
                    aria-hidden
                  />
                )}
                <span>{fam.label}</span>
              </button>
            );
          })}
        </div>

        {/* Surface Reactivity Test Bench */}
        <div
          className="inline-flex items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--card-subtle)] p-0.5"
          role="group"
          aria-label="Test logos on surface background"
        >
          {SURFACE_MODES.map((mode) => {
            const active = surface === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  setSurface(mode.id);
                  setInspectorBg(null);
                }}
                className={`inline-flex h-6 items-center gap-1.5 rounded-full px-2 font-mono text-[10px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--foreground)] text-[var(--background)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {mode.swatch && (
                  <span
                    className="size-2 rounded-full border border-black/20"
                    style={{ backgroundColor: mode.swatch }}
                    aria-hidden
                  />
                )}
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Periodic Lattice (Proportion-True Brand Matrix) */}
      <div className="blueprint-bg p-4 sm:p-5">
        {/* Period I: Core Marks, Micro Token & Heritage Crest */}
        <div className="mb-1.5 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
          <span>Period I · Marks &amp; Crests</span>
          <span>1:1 Isotopes</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {renderTile("primary", "", "h-[96px]")}
          {renderTile("micro", "", "h-[96px]")}
          {renderTile("mono", "", "h-[96px]")}
          {renderTile("bolt", "", "h-[96px]")}
        </div>

        {/* Period II: Wide Horizontal Lockups (left 4 cols) + Tall 4:5 Botanical Seal (right 2 cols) */}
        <div className="mb-1.5 mt-4 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
          <span>Period II · Horizontal Lockups &amp; Collector Seal</span>
          <span>6:1 · 4:5</span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-6">
          <div className="flex flex-col gap-2.5 sm:col-span-4">
            {renderTile("wordmark-dark", "", "h-[68px]")}
            {renderTile("wordmark-light", "", "h-[68px]")}
          </div>
          {renderTile("seal", "sm:col-span-2", "h-[188px] sm:h-[200px]")}
        </div>
      </div>

      {/* Docked Elemental Specimen Inspector */}
      <div className="border-t border-[var(--border)] bg-[var(--background)]">
        <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-[1.05fr_1fr] sm:divide-x sm:divide-y-0">
          {/* Left: Interactive Specimen Preview Stage */}
          <div className="p-4 sm:p-5">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                Specimen Stage · {selected.isotope}
              </span>

              <div className="flex items-center gap-1.5">
                {["#0F1111", "#1A1D24", "#FFFFFF", "#FE5100"].map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setInspectorBg(hex)}
                    aria-label={`Preview on ${hex}`}
                    title={`Preview on ${hex}`}
                    style={{ backgroundColor: hex }}
                    className={`size-4 rounded-full border transition-transform hover:scale-[1.03] ${
                      previewBg.toUpperCase() === hex
                        ? "ring-2 ring-[#FE5100] ring-offset-1 ring-offset-[var(--background)] border-white/40"
                        : "border-[var(--border-strong)]"
                    }`}
                  />
                ))}

                <button
                  type="button"
                  onClick={() => setShowGrid((g) => !g)}
                  className={`ml-1 rounded-md border px-1.5 py-0.5 font-mono text-[9.5px] transition-colors ${
                    showGrid
                      ? "border-[#FE5100]/50 bg-[#FE5100]/12 text-[#FE5100]"
                      : "border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  Grid
                </button>
              </div>
            </div>

            <div
              style={{ backgroundColor: previewBg }}
              className={`relative flex h-[196px] w-full items-center justify-center overflow-hidden rounded-2xl border transition-colors ${
                previewIsLight ? "border-black/12" : "border-white/12"
              }`}
            >
              {/* Toggleable Safe-Zone Architectural Guides */}
              {showGrid && (
                <div className="pointer-events-none absolute inset-0" aria-hidden>
                  <div
                    className={`absolute inset-x-0 top-1/2 h-px border-t border-dashed ${
                      previewIsLight ? "border-black/12" : "border-white/12"
                    }`}
                  />
                  <div
                    className={`absolute inset-y-0 left-1/2 w-px border-l border-dashed ${
                      previewIsLight ? "border-black/12" : "border-white/12"
                    }`}
                  />
                  <div
                    className={`absolute inset-5 rounded-xl border border-dashed ${
                      previewIsLight ? "border-black/15" : "border-white/15"
                    }`}
                  />
                  <span
                    className={`absolute bottom-2 left-3 font-mono text-[9px] ${
                      previewIsLight ? "text-black/40" : "text-white/40"
                    }`}
                  >
                    CLEAR ZONE · {selected.ratio}
                  </span>
                  <span
                    className={`absolute bottom-2 right-3 font-mono text-[9px] ${
                      previewIsLight ? "text-black/40" : "text-white/40"
                    }`}
                  >
                    {previewBg.toUpperCase()}
                  </span>
                </div>
              )}

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selected.src}
                alt={`${selected.name} specimen preview`}
                className={`relative z-10 object-contain ${
                  selected.family === "lockup"
                    ? "max-h-[48px] max-w-[84%]"
                    : selected.id === "sd-micro-dark"
                      ? "size-[72px]"
                      : "max-h-[136px] max-w-[72%]"
                }`}
              />
            </div>
          </div>

          {/* Right: Elemental Metadata & Actions */}
          <div className="flex flex-col justify-between p-4 sm:p-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[22px] font-bold leading-none text-[#FE5100]">
                      {selected.symbol}
                    </span>
                    <span
                      style={{
                        backgroundColor: `${selected.familyColor}22`,
                        color: selected.familyColor,
                      }}
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold"
                    >
                      {selected.familyLabel}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-[15px] font-semibold text-[var(--foreground)]">
                    {selected.name}
                  </h3>
                </div>

                <span className="rounded-lg border border-[var(--border)] bg-[var(--card-subtle)] px-2 py-1 font-mono text-[11px] font-semibold text-[var(--muted-foreground)]">
                  No. {selected.isotope}
                </span>
              </div>

              <p className="mt-2.5 text-[12.5px] leading-relaxed text-[var(--muted-foreground)]">
                {selected.summary}
              </p>

              {/* Notion/Linear Property List */}
              <dl className="mt-3.5 space-y-2 border-t border-[var(--border)] pt-3 text-[12px]">
                <div className="flex items-center justify-between gap-3">
                  <dt className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                    Spec
                  </dt>
                  <dd className="font-mono text-[11px] font-medium text-[var(--foreground)]">
                    {selected.dimensions} · {selected.fileSize}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                    Polarity
                  </dt>
                  <dd className="text-[11.5px] font-medium text-[var(--foreground)]">
                    {selected.polarityLabel}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 font-mono text-[10.5px] text-[var(--muted-foreground)]">
                    Best for
                  </dt>
                  <dd className="text-right text-[11.5px] text-[var(--foreground)]/85">
                    {selected.usage}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <dt className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                    Bonded with
                  </dt>
                  <dd className="flex flex-wrap justify-end gap-1.5">
                    {selected.bonds.map((bond) => {
                      const target = logoElements.find((e) => e.id === bond.targetId);
                      if (!target) return null;
                      return (
                        <button
                          key={bond.targetId}
                          type="button"
                          onClick={() => handleSelect(target.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-0.5 font-mono text-[10px] text-[var(--foreground)] transition-colors hover:border-[#269CEF] hover:text-[#269CEF]"
                          title={`${bond.relation}: ${target.name}`}
                        >
                          <span
                            className="size-1.5 rounded-full"
                            style={{ backgroundColor: target.familyColor }}
                          />
                          <span>{target.symbol}</span>
                        </button>
                      );
                    })}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Download & Copy Actions */}
            <div className="mt-4 flex items-center gap-2 border-t border-[var(--border)] pt-3.5">
              <a
                href={selected.src}
                download={selected.filename}
                className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#FE5100] px-3.5 text-[12px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                <span>Download PNG</span>
                <span className="font-mono text-[11px]" aria-hidden>
                  ↓
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyPath}
                className="inline-flex h-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--card)] px-3.5 font-mono text-[11px] font-medium text-[var(--foreground)] transition-colors hover:border-[#FE5100]/60"
              >
                {copiedPath ? "Copied ✓" : "Copy URL"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
