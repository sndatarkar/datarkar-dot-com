"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";

import { StickerIcon } from "@/components/sticker-icons";
import { msUntilNextPuzzle, puzzleNumberFor } from "@/lib/games/daily";
import { gameByKey, type GameKey } from "@/lib/games/registry";
import { computeStats, readResults, type GameStats, type PuzzleStatus } from "@/lib/games/stats";
import { syncResult } from "@/lib/games/sync-result";
import { useViewer } from "@/lib/use-viewer";
import { site } from "@/lib/content";

export type TileState = "correct" | "present" | "absent";

const noop = () => () => {};

/** Today's puzzle number — client only (null during SSR/hydration), so the
 *  static page never bakes in a stale day and boards can read localStorage
 *  in their initial state without a hydration mismatch. */
export function useTodayPuzzle(game: GameKey): number | null {
  return useSyncExternalStore(noop, () => puzzleNumberFor(game), () => null);
}

/** Saved board state for one puzzle, persisted on every change. */
export function useSavedState<T extends { status: PuzzleStatus }>(key: string, initial: T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);
  return [state, setState] as const;
}

export function useToast() {
  const [toast, setToast] = useState("");
  const flash = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(""), 1400);
  };
  return [toast, flash] as const;
}

/** Physical keyboard → onKey, without hijacking shortcuts or real inputs. */
export function useKeyboard(onKey: (k: string) => void, map: (e: KeyboardEvent) => string | null) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const k = e.key === "Enter" ? "enter" : e.key === "Backspace" ? "back" : map(e);
      if (k) {
        e.preventDefault();
        onKey(k);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });
}

export function Tile({
  state,
  char = "",
  flip = false,
  delay = 0,
}: {
  state?: TileState;
  char?: string;
  flip?: boolean;
  delay?: number;
}) {
  return (
    <div
      className={`game-tile ${state ? `game-tile--${state}` : char ? "game-tile--filled" : ""} ${flip ? "animate-tile-flip" : ""}`}
      style={flip ? { animationDelay: `${delay}s` } : undefined}
    >
      {char}
    </div>
  );
}

export type KeyDef = { label: string; value: string; wide?: boolean };

export function Keyboard({
  rows,
  keyStates,
  onKey,
}: {
  rows: KeyDef[][];
  keyStates: Record<string, TileState | undefined>;
  onKey: (value: string) => void;
}) {
  return (
    <div className="flex w-full max-w-[26rem] flex-col gap-1.5">
      {rows.map((row, i) => (
        <div key={i} className="flex justify-center gap-1.5">
          {row.map((k) => {
            const st = keyStates[k.value];
            return (
              <button
                key={k.value}
                type="button"
                onClick={() => onKey(k.value)}
                aria-label={k.value === "enter" ? "Enter" : k.value === "back" ? "Backspace" : k.label}
                className={`game-key ${st ? `game-tile--${st}` : ""} ${k.wide ? "flex-[1.5]" : "flex-1"}`}
              >
                {k.label}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Countdown() {
  const [ms, setMs] = useState(msUntilNextPuzzle);
  useEffect(() => {
    const id = setInterval(() => setMs(msUntilNextPuzzle()), 1000);
    return () => clearInterval(id);
  }, []);
  const s = Math.floor(ms / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <span className="font-mono">
      {pad(Math.floor(s / 3600))}:{pad(Math.floor((s % 3600) / 60))}:{pad(s % 60)}
    </span>
  );
}

/** Shared frame: header + how-to bubble + board + end-of-game panel. */
export function GameFrame({
  game,
  puzzle,
  status,
  tries,
  maxGuesses,
  resultLine,
  grid,
  guesses,
  toast,
  children,
}: {
  game: GameKey;
  puzzle: number;
  status: PuzzleStatus;
  tries: number;
  maxGuesses: number;
  resultLine: string;
  grid: string;
  /** Raw guesses, re-checked on the server before a signed-in result is saved. */
  guesses: string[];
  toast: string;
  children: React.ReactNode;
}) {
  const cfg = gameByKey(game);
  // Re-derived each render (a few localStorage keys). Today's status is merged in
  // because the board persists it in an effect, after this render.
  const local = computeStats({ ...readResults(cfg.slug), [puzzle]: status }, puzzle);
  // Signed in: the account's streaks (every device) replace the browser-only ones.
  const [cloud, setCloud] = useState<GameStats | null>(null);
  const viewer = useViewer();
  const signedIn = !!viewer; // not the object: it changes again once the username loads
  useEffect(() => {
    if (status === "playing" || !signedIn) return;
    let live = true;
    void syncResult(game, puzzle, guesses).then((s) => live && setCloud(s));
    return () => {
      live = false;
    };
  }, [game, puzzle, status, signedIn, guesses]);
  const stats = cloud ?? local;
  const [copied, setCopied] = useState(false);

  const share = () => {
    const score = status === "won" ? `${tries}/${maxGuesses}` : `X/${maxGuesses}`;
    const text = `${cfg.name} #${puzzle} ${score}\n${grid}\n\n${site.url}/games/${cfg.slug}`;
    void navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="flex flex-col items-center gap-4 px-4 py-5 sm:px-5">
      <div className="flex w-full items-center justify-between gap-3">
        <h1 className="font-display inline-flex items-center gap-2 text-[26px] leading-none">
          <StickerIcon name={cfg.icon} className="size-7" />
          {cfg.name}
          <span className="font-mono text-[12px] text-[var(--muted-foreground)]">#{puzzle}</span>
        </h1>
        {stats.currentStreak > 0 && (
          <span className="pn-chip font-mono text-[11px]" title={`${stats.currentStreak}-day streak`}>
            <StickerIcon name="spark" className="size-3.5" />
            {stats.currentStreak} day streak
          </span>
        )}
      </div>

      <p className="pn-bubble mb-1 w-full px-3.5 py-2.5 text-[12.5px] text-[var(--muted-foreground)]">{cfg.howto}</p>

      {children}

      <div role="status" aria-live="polite" className="min-h-7">
        {toast && <span className="pn-chip pn-chip-selected text-[12px]">{toast}</span>}
      </div>

      {status !== "playing" && (
        <div className="pn-card pn-stack mx-0 w-full max-w-[26rem] p-4 text-center">
          <p className="font-display text-[22px] leading-tight">{status === "won" ? "Nice solve!" : "Good try!"}</p>
          <p className="mt-0.5 text-[13px] text-[var(--muted-foreground)]">{resultLine}</p>
          <dl className="mt-3 grid grid-cols-4 divide-x divide-[var(--border)] border-y border-[var(--border)] py-2">
            {[
              ["Played", stats.played],
              ["Win %", stats.winRate],
              ["Streak", stats.currentStreak],
              ["Best", stats.maxStreak],
            ].map(([label, value]) => (
              <div key={label}>
                <dd className="text-[18px] font-semibold">{value}</dd>
                <dt className="font-mono text-[10.5px] text-[var(--muted-foreground)]">{label}</dt>
              </div>
            ))}
          </dl>
          {viewer === null && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && (
            <p className="mt-2 text-[12px] text-[var(--muted-foreground)]">
              <Link href={`/login?next=/games/${cfg.slug}`} className="font-semibold text-[var(--foreground)] underline underline-offset-2">
                Log in
              </Link>{" "}
              to keep your streak on every device.
            </p>
          )}
          <div className="mt-3 flex items-center justify-between gap-3 text-[12px] text-[var(--muted-foreground)]">
            <span>
              Next puzzle in <Countdown />
            </span>
            <button type="button" onClick={share} className="pn-btn-primary h-9 px-4 text-[12.5px]">
              {copied ? "Copied ✓" : "Share result"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
