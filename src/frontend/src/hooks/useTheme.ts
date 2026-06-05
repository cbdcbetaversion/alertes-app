import { useCallback, useEffect, useState } from "react";

export type Theme = "dark" | "light";

function getThemeFromTime(): Theme {
  const hour = new Date().getHours();
  // Day mode: 7h00 to 20h00
  return hour >= 7 && hour < 20 ? "light" : "dark";
}

export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    // Auto theme based on current time, ignoring stored preference
    return getThemeFromTime();
  });

  // Apply theme to DOM
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("alertes_theme", theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Auto-update theme every minute based on real time
  useEffect(() => {
    const interval = setInterval(() => {
      const newTheme = getThemeFromTime();
      setTheme(newTheme);
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return [theme, toggleTheme];
}
