import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Theme } from "../types";

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

function applyTheme(theme: Theme) {
  const html = document.documentElement;
  // Remove all theme data attributes
  html.removeAttribute("data-theme");
  // Set class for dark/light
  const darkThemes: Theme[] = [
    "midnight",
    "forest",
    "deep-water",
    "dusk",
    "slate",
  ];
  if (darkThemes.includes(theme)) {
    html.classList.add("dark");
    html.style.colorScheme = "dark";
  } else {
    html.classList.remove("dark");
    html.style.colorScheme = "light";
  }
  // Apply theme attribute (midnight is default root, others use data-theme)
  if (theme !== "midnight") {
    html.setAttribute("data-theme", theme);
  }
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "midnight",
      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },
    }),
    {
      name: "aetheria-theme",
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyTheme(state.theme);
        }
      },
    },
  ),
);
