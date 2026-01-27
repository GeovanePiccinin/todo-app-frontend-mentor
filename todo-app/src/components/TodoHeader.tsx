type TodoHeaderProps = {
  onToggleTheme?: () => void;
};

export function TodoHeader({ onToggleTheme }: TodoHeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-3xl font-bold tracking-[0.4em] text-white">TODO</h1>

      <button
        aria-label="Toggle theme"
        onClick={onToggleTheme}
        className="h-6 w-6"
      />
    </header>
  );
}
