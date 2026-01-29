import type { TodoFilter } from "../todos/types";

type FilterBarProps = {
  value: TodoFilter;
  onChange: (filter: TodoFilter) => void;
};

export function FilterBar({ value, onChange }: FilterBarProps) {
  return (
    <div className="flex justify-center gap-6 rounded-md bg-(--color-surface) py-3 shadow sm:hidden">
      {(["all", "active", "completed"] as const).map((f) => (
        <button
          aria-label={`filter-${f}`}
          key={f}
          onClick={() => onChange(f)}
          className={`font-bold ${
            value === f
              ? "text-(--color-primary)"
              : "text-(--color-muted) hover:text-(--color-text)"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
