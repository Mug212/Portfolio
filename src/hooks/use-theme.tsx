import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = "ember" | "midnight" | "daylight" | "terminal";

export const THEMES: { id: Theme; label: string; hint: string }[] = [
  { id: "ember", label: "Ember", hint: "Ember theme, black with orange" },
  { id: "midnight", label: "Midnight", hint: "Midnight theme, dark blue editor" },
  { id: "daylight", label: "Daylight", hint: "Daylight theme, light" },
  { id: "terminal", label: "Terminal", hint: "Terminal theme, green on black" },
];

const STORAGE_KEY = "portfolio-theme";
const THEME_COLOR: Record<Theme, string> = {
  ember: "#0a0807",
  midnight: "#080d18",
  daylight: "#f7f9fc",
  terminal: "#060906",
};

const isTheme = (v: unknown): v is Theme => v === "ember" || v === "midnight" || v === "daylight" || v === "terminal";

const readInitial = (): Theme => {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.getAttribute("data-theme");
    if (isTheme(attr)) return attr;
  }
  return "ember";
};

type ThemeContextValue = { theme: Theme; setTheme: (t: Theme) => void };

const ThemeContext = createContext<ThemeContextValue>({ theme: "ember", setTheme: () => {} });

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>(readInitial);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.classList.toggle("dark", theme !== "daylight");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
  }, [theme]);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    try {
      localStorage.setItem(STORAGE_KEY, t);
    } catch {
      /* storage can be blocked; the theme still applies for this visit */
    }
  }, []);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);
