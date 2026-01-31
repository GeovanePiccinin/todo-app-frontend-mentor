import { useThemeStore } from "../store/useThemeStore";

export function TodoHeader() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <header className="flex items-center justify-between mb-8">
      <h1 className="text-white text-3xl font-bold tracking-[0.4em]">TODO</h1>

      <button
        type="button"
        aria-label="Toggle theme"
        onClick={() => toggleTheme()}
        className="
          h-6 w-6
          bg-center bg-no-repeat bg-contain
          transition-opacity
          hover:opacity-80
        "
        style={{
          backgroundImage:
            theme === "dark" ? "url('/icon-sun.svg')" : "url('/icon-moon.svg')",
        }}
      />
    </header>
  );
}
