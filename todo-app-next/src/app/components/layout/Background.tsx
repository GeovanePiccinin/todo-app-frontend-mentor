"use client";

import { useTheme } from "next-themes";

export default function Background() {
  const { theme } = useTheme();

  const desktop =
    theme === "dark"
      ? "bg-[url('/bg-desktop-dark.jpg')]"
      : "bg-[url('/bg-desktop-light.jpg')]";

  const mobile =
    theme === "dark"
      ? "bg-[url('/bg-mobile-dark.jpg')]"
      : "bg-[url('/bg-mobile-light.jpg')]";

  return (
    <>
      {/* Desktop */}
      <div
        className={`hidden sm:block absolute top-0 left-0 w-full h-[300px] ${desktop} bg-cover bg-center`}
      />

      {/* Mobile */}
      <div
        className={`sm:hidden absolute top-0 left-0 w-full h-[200px] ${mobile} bg-cover bg-center`}
      />
    </>
  );
}
