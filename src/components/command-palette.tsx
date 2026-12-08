"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { useTheme } from "@/components/theme-provider";
import { caseStudies, companies, site } from "@/lib/content";
import { StickerIcon } from "@/components/sticker-icons";
import { GAMES } from "@/lib/games/registry";

type CommandItem = {
  id: string;
  group: "Navigate" | "Case Studies" | "Ventures" | "Actions";
  label: string;
  hint?: string;
  action: () => void;
};

function CommandPaletteDialog() {
  const { setCommandOpen, setTheme, theme } = useTheme();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const go = (href: string, external?: boolean) => {
      setCommandOpen(false);
      if (external) {
        window.open(href, "_blank", "noopener,noreferrer");
      } else {
        router.push(href);
      }
    };

    return [
      { id: "nav-home", group: "Navigate", label: "Home", hint: "/", action: () => go("/") },
      { id: "nav-logos", group: "Navigate", label: "My Logos — Element 95", hint: "/logos", action: () => go("/logos") },
      { id: "nav-work", group: "Navigate", label: "All case studies", hint: "/work", action: () => go("/work") },
      { id: "nav-testimonials", group: "Navigate", label: "All testimonials", hint: "/testimonials", action: () => go("/testimonials") },
      { id: "nav-games", group: "Navigate", label: "Daily games", hint: "/games", action: () => go("/games") },
      ...GAMES.map((g) => ({
        id: `game-${g.slug}`,
        group: "Navigate" as const,
        label: `Play ${g.name}`,
        hint: g.tag,
        action: () => go(`/games/${g.slug}`),
      })),
      { id: "nav-blog", group: "Navigate", label: "Blog", hint: "/blog", action: () => go("/blog") },
      { id: "nav-tweets", group: "Navigate", label: "Tweets", hint: "/tweets", action: () => go("/tweets") },
      { id: "nav-bookshelf", group: "Navigate", label: "Bookshelf", hint: "/bookshelf", action: () => go("/bookshelf") },
      { id: "nav-about", group: "Navigate", label: "About & Experience", hint: "/about", action: () => go("/about") },
      ...caseStudies.map((study) => ({
        id: `cs-${study.slug}`,
        group: "Case Studies" as const,
        label: study.client,
        hint: study.metric.value,
        action: () => go(`/work/${study.slug}`),
      })),
      ...companies.map((company) => ({
        id: `co-${company.name}`,
        group: "Ventures" as const,
        label: company.name,
        hint: company.role,
        action: () =>
          company.url ? go(company.url, true) : go("/about#ventures"),
      })),
      {
        id: "act-meeticulous",
        group: "Actions",
        label: "Open Meeticulous (meeticulous.com/welcome)",
        hint: "↗",
        action: () => go("https://meeticulous.com/welcome", true),
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub (@thekalamwala)",
        hint: "↗",
        action: () => go(site.githubUrl, true),
      },
      {
        id: "act-book",
        group: "Actions",
        label: "Book a call",
        hint: "↗",
        action: () => go(site.bookingUrl, true),
      },
      {
        id: "act-email",
        group: "Actions",
        label: copiedNotice ? "Copied email address!" : `Copy email (${site.email})`,
        action: () => {
          void navigator.clipboard?.writeText(site.email);
          setCopiedNotice(true);
          setTimeout(() => {
            setCopiedNotice(false);
            setCommandOpen(false);
          }, 600);
        },
      },
      {
        id: "act-theme-light",
        group: "Actions",
        label: "Theme: Light mode",
        hint: theme === "light" ? "active" : undefined,
        action: () => {
          setTheme("light");
          setCommandOpen(false);
        },
      },
      {
        id: "act-theme-dark",
        group: "Actions",
        label: "Theme: Dark mode",
        hint: theme === "dark" ? "active" : undefined,
        action: () => {
          setTheme("dark");
          setCommandOpen(false);
        },
      },
      {
        id: "act-theme-torch",
        group: "Actions",
        label: "Theme: Diya Lamp mode (extra dark)",
        hint: theme === "torch" ? "active" : "diya",
        action: () => {
          setTheme("torch");
          setCommandOpen(false);
        },
      },
    ];
  }, [router, setCommandOpen, setTheme, theme, copiedNotice]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q)),
    );
  }, [items, query]);

  useEffect(() => {
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setCommandOpen(false);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (event.key === "Enter" && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].action();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, activeIndex, setCommandOpen]);

  const groups = Array.from(new Set(filtered.map((i) => i.group)));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0F1111]/40 px-4 pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => setCommandOpen(false)}
    >
      <div
        className="pn-stack w-full max-w-[460px] overflow-hidden rounded-[10px] border-[1.5px] border-[var(--ink)] bg-[var(--popover)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <StickerIcon name="search" className="size-[18px]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command, page, or theme..."
            className="w-full bg-transparent text-[13px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            className="rounded border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[330px] overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--muted-foreground)]">
              No matching commands or pages.
            </p>
          ) : (
            groups.map((group) => (
              <div key={group} className="mb-1.5 last:mb-0">
                <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                  {group}
                </p>
                {filtered
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const globalIdx = filtered.indexOf(item);
                    const isActive = globalIdx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between rounded-[8px] px-2.5 py-2 text-left text-[13px] transition-colors ${
                          isActive
                            ? "bg-[var(--accent)] text-[var(--foreground)]"
                            : "text-[var(--foreground)]/85 hover:bg-[var(--accent)]"
                        }`}
                      >
                        <span className="truncate font-medium">{item.label}</span>
                        {item.hint && (
                          <span className="ml-3 shrink-0 font-mono text-[11px] text-[var(--muted-foreground)]">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    );
                  })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--paper)] px-3.5 py-2 font-mono text-[10px] text-[var(--muted-foreground)]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[var(--border)] bg-[var(--muted)] px-1 py-0.5">↑</kbd>
              <kbd className="rounded border border-[var(--border)] bg-[var(--muted)] px-1 py-0.5">↓</kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[var(--border)] bg-[var(--muted)] px-1 py-0.5">↵</kbd>
              Select
            </span>
          </div>
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded border border-[var(--border)] bg-[var(--muted)] px-1 py-0.5">Esc</kbd>
            Close
          </span>
        </div>
      </div>
    </div>
  );
}

export function CommandPalette() {
  const { commandOpen } = useTheme();
  if (!commandOpen) return null;
  return <CommandPaletteDialog />;
}
