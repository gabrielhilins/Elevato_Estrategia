"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { THEME_OVERRIDE_TTL_MS, THEME_STORAGE_KEY } from "./theme-script";

export type Theme = "light" | "dark";
export type DayPeriod = "day" | "night";

interface StoredThemeOverride {
  theme: Theme;
  period: DayPeriod;
  expiresAt: number;
}

interface ThemeSnapshot {
  theme: Theme;
  period: DayPeriod;
  isManualOverride: boolean;
  mounted: boolean;
}

interface ThemeContextValue extends ThemeSnapshot {
  setTheme: (nextTheme: Theme) => void;
  toggleTheme: () => void;
  resetToAuto: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const SERVER_SNAPSHOT: ThemeSnapshot = {
  theme: "light",
  period: "day",
  isManualOverride: false,
  mounted: false,
};

export function getPeriodForHour(hour: number): DayPeriod {
  return hour >= 6 && hour < 18 ? "day" : "night";
}

export function getAutoThemeForPeriod(period: DayPeriod): Theme {
  return period === "day" ? "light" : "dark";
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void | Promise<void>) => {
    finished: Promise<void>;
  };
};

function applyThemeToDocument(theme: Theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;

  root.setAttribute("data-theme", theme);
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  root.style.colorScheme = theme;
}

let activeTransitionId = 0;

function transitionThemeUpdate(nextTheme: Theme) {
  if (typeof document === "undefined") {
    emitThemeChange();
    return;
  }

  const doc = document as DocumentWithViewTransition;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!doc.startViewTransition || prefersReduced) {
    applyThemeToDocument(nextTheme);
    emitThemeChange();
    return;
  }

  const root = document.documentElement;
  const transitionId = ++activeTransitionId;
  root.classList.add("theme-switching");

  try {
    const transition = doc.startViewTransition(() => {
      applyThemeToDocument(nextTheme);
      flushSync(() => {
        emitThemeChange();
      });
      // Força o recálculo síncrono de variáveis CSS (--bg-canvas, --bg-canvas-alt) e seletores .dark
      // antes de o navegador capturar o snapshot "new" da View Transition.
      void root.offsetHeight;
    });

    transition.finished
      .catch(() => {
        // Ignora abort caso o usuário clique repetidamente no botão de tema
      })
      .finally(() => {
        if (activeTransitionId === transitionId) {
          root.classList.remove("theme-switching");
        }
      });
  } catch {
    if (activeTransitionId === transitionId) {
      root.classList.remove("theme-switching");
    }
    applyThemeToDocument(nextTheme);
    emitThemeChange();
  }
}

function computeClientSnapshot(): ThemeSnapshot {
  const period = getPeriodForHour(new Date().getHours());
  const autoTheme = getAutoThemeForPeriod(period);

  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredThemeOverride>;
      const notExpired =
        parsed &&
        typeof parsed.expiresAt === "number" &&
        Date.now() < parsed.expiresAt;

      if (
        notExpired &&
        parsed.period === period &&
        (parsed.theme === "light" || parsed.theme === "dark")
      ) {
        return {
          theme: parsed.theme,
          period,
          isManualOverride: true,
          mounted: true,
        };
      }
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }

  return {
    theme: autoTheme,
    period,
    isManualOverride: false,
    mounted: true,
  };
}

// Store externa para sincronizar tema via useSyncExternalStore sem setState em useEffect
const listeners = new Set<() => void>();
let cachedSnapshot: ThemeSnapshot | null = null;

function getClientSnapshot(): ThemeSnapshot {
  const next = computeClientSnapshot();
  if (
    cachedSnapshot &&
    cachedSnapshot.theme === next.theme &&
    cachedSnapshot.period === next.period &&
    cachedSnapshot.isManualOverride === next.isManualOverride &&
    cachedSnapshot.mounted === next.mounted
  ) {
    return cachedSnapshot;
  }
  cachedSnapshot = next;
  return cachedSnapshot;
}

function emitThemeChange() {
  cachedSnapshot = null;
  listeners.forEach((listener) => listener());
}

function subscribeThemeStore(callback: () => void) {
  listeners.add(callback);

  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) {
      const next = computeClientSnapshot();
      transitionThemeUpdate(next.theme);
    }
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeThemeStore,
    getClientSnapshot,
    () => SERVER_SNAPSHOT
  );

  // Mantém o atributo DOM sincronizado, monitora a virada de horário (06:00 / 18:00) e a expiração de 15min
  useEffect(() => {
    applyThemeToDocument(snapshot.theme);

    const checkThemeExpiry = () => {
      const next = computeClientSnapshot();
      if (
        next.theme !== snapshot.theme ||
        next.period !== snapshot.period ||
        next.isManualOverride !== snapshot.isManualOverride
      ) {
        transitionThemeUpdate(next.theme);
      }
    };

    const intervalId = window.setInterval(checkThemeExpiry, 30_000);

    let expiryTimeoutId: number | undefined;
    if (snapshot.isManualOverride) {
      try {
        const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<StoredThemeOverride>;
          if (typeof parsed.expiresAt === "number") {
            const remainingMs = Math.max(0, parsed.expiresAt - Date.now());
            expiryTimeoutId = window.setTimeout(checkThemeExpiry, remainingMs + 50);
          }
        }
      } catch {
        // Ignore storage read errors
      }
    }

    return () => {
      window.clearInterval(intervalId);
      if (expiryTimeoutId !== undefined) {
        window.clearTimeout(expiryTimeoutId);
      }
    };
  }, [snapshot.theme, snapshot.period, snapshot.isManualOverride]);

  const setTheme = useCallback((nextTheme: Theme) => {
    const currentPeriod = getPeriodForHour(new Date().getHours());
    const payload: StoredThemeOverride = {
      theme: nextTheme,
      period: currentPeriod,
      expiresAt: Date.now() + THEME_OVERRIDE_TTL_MS,
    };

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }

    transitionThemeUpdate(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(snapshot.theme === "dark" ? "light" : "dark");
  }, [snapshot.theme, setTheme]);

  const resetToAuto = useCallback(() => {
    const currentPeriod = getPeriodForHour(new Date().getHours());
    const autoTheme = getAutoThemeForPeriod(currentPeriod);

    try {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }

    transitionThemeUpdate(autoTheme);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        ...snapshot,
        setTheme,
        toggleTheme,
        resetToAuto,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme deve ser usado dentro de um ThemeProvider.");
  }
  return ctx;
}
