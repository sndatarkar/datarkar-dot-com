"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

export type Theme = "light" | "dark" | "torch";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (next: Theme) => void;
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

  const setTheme = useCallback((next: Theme) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    applyThemeClasses(next);
    window.dispatchEvent(new Event(THEME_EVENT));
    playClickSound();
  }, []);

  // Cycle: light -> dark -> torch (Diya Lamp extra-dark) -> light
  // Touch devices skip torch because cursor + hover is required.
  const toggleTheme = useCallback(() => {
    const coarse =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none)").matches;
    if (coarse) {
      setTheme(theme === "dark" ? "light" : "dark");
      return;
    }
    const idx = ORDER.indexOf(theme);
    const next = ORDER[(idx + 1) % ORDER.length];
    setTheme(next);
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
