"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Theme = "blue" | "light";

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("blue");
  const [mounted, setMounted] = useState(false);

  // Restore saved theme
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("habit-theme");

      if (savedTheme === "blue" || savedTheme === "light") {
        setThemeState(savedTheme);
      }
    } catch {
      // Local storage unavailable
    }

    setMounted(true);
  }, []);

  // Apply theme globally and save preference
  useEffect(() => {
    if (!mounted) return;

    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem("habit-theme", theme);
    } catch {
      // Local storage unavailable
    }
  }, [theme, mounted]);

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) =>
      current === "blue" ? "light" : "blue"
    );
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}