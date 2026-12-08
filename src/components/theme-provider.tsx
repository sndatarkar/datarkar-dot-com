"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark" | "torch";
type RevealOrigin = { clientX: number; clientY: number };

type ThemeContextValue = {
  theme: Theme;
  /** Pass the click event to reveal the new theme in a circle from that point. */
  toggleTheme: (at?: RevealOrigin) => void;
  setTheme: (next: Theme, at?: RevealOrigin) => void;
  openCommandPalette: () => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
  setTheme: () => {},
  openCommandPalette: () => {},
  commandOpen: false,
  setCommandOpen: () => {},
});

const THEME_STORAGE_KEY = "sd-theme-v2";
const THEME_EVENT = "sd-theme-change";
const ORDER: Theme[] = ["light", "dark", "torch"];

function subscribeTheme(onStoreChange: () => void) {
  window.addEventListener(THEME_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getClientTheme(): Theme {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === "light" || raw === "dark" || raw === "torch") return raw;
    return "light";
  } catch {
    return "light";
  }
}

function applyThemeClasses(next: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.classList.remove("light", "dark", "torch");
  root.classList.add(next);
  // Status bar / browser chrome follows the in-app theme, not just the OS scheme.
  const bar = next === "light" ? "#FAFAF8" : next === "dark" ? "#0F1111" : "#000000";
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", bar));
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
    });
  });
}

function playClickSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(620, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.04);
    gain.gain.setValueAtTime(0.055, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
    setTimeout(() => {
      void ctx.close();
    }, 100);
  } catch {
    // Audio playback optional
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<Theme>(
    subscribeTheme,
    getClientTheme,
    () => "light",
  );
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    applyThemeClasses(theme);
  }, [theme]);

  const setTheme = useCallback((next: Theme, at?: RevealOrigin) => {
    const swap = () => {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      applyThemeClasses(next);
      // Render synchronously so the view-transition snapshot already shows the new theme.
      flushSync(() => window.dispatchEvent(new Event(THEME_EVENT)));
    };
    playClickSound();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!at || reduce || !document.startViewTransition) {
      swap();
      return;
    }
    // Circle reveal growing from the clicked button until it covers the far corner.
    const { clientX: x, clientY: y } = at;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(swap);
    // If the page can't paint (throttled/hidden), skip the effect rather than leave the theme stuck.
    const guard = setTimeout(() => vt.skipTransition(), 300);
    vt.updateCallbackDone.finally(() => clearTimeout(guard)).catch(() => {});
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    }, () => {});
  }, []);

  // Cycle: light -> dark -> torch (Diya Lamp extra-dark) -> light
  // Touch devices skip torch because cursor + hover is required.
  const toggleTheme = useCallback((at?: RevealOrigin) => {
    const coarse =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none)").matches;
    if (coarse) {
      setTheme(theme === "dark" ? "light" : "dark", at);
      return;
    }
    const idx = ORDER.indexOf(theme);
    const next = ORDER[(idx + 1) % ORDER.length];
    setTheme(next, at);
  }, [theme, setTheme]);

  const openCommandPalette = useCallback(() => {
    setCommandOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        openCommandPalette,
        commandOpen,
        setCommandOpen,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
