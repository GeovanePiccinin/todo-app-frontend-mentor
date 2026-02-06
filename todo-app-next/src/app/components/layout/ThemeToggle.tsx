"use client";

import { useTheme } from "next-themes";
import Image from "next/image";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="cursor-pointer"
    >
      <Image
        src={isDark ? "/icon-sun.svg" : "/icon-moon.svg"}
        alt="toggle theme"
        width={26}
        height={26}
      />
    </button>
  );
}
