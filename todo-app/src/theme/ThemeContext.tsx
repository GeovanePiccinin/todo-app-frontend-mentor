import { createContext } from "react";
import type { Theme } from "./theme.types";
type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);
