import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark";

// Define the type for the store's state and actions
type ThemeState = {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "light",

      setTheme: (theme: Theme) => set({ theme }),

      toggleTheme: () => {
        const next = get().theme === "dark" ? "light" : "dark";
        set({ theme: next });
      },
    }),
    {
      name: "theme", // localStorage key
    },
  ),
);
