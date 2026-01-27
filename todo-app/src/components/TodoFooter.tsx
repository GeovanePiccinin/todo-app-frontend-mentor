import type { TodoFilter } from "../todos/types";

type TodoFooterProps = {
  itemsLeft: number;
  filter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  onClearCompleted: () => void;
};

export function TodoFooter({
  itemsLeft,
  filter,
  onFilterChange,
  onClearCompleted,
}: TodoFooterProps) {
  return (
    <footer
      className="
        flex items-center justify-between
        px-5 py-4 text-sm
        text-(--color-muted)
        border-t border-black/5 dark:border-white/10
      "
    >
      <span>{itemsLeft} items left</span>

      {/* Desktop filters */}
      <div className="hidden md:flex gap-4 font-bold">
        {(["all", "active", "completed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={
              filter === f
                ? "text-(--color-primary)"
                : "hover:text-(--color-text)"
            }
          >
            {f}
          </button>
        ))}
      </div>

      <button onClick={onClearCompleted} className="hover:text-(--color-text)">
        Clear completed
      </button>
    </footer>
  );
}
