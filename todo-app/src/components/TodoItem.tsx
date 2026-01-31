import clsx from "clsx";
import type { Todo } from "../todos/types";
import { useDeleteTodo, useToggleTodo } from "../todos/useTodos";

type TodoItemProps = {
  todo: Todo;
};

export function TodoItem({ todo }: TodoItemProps) {
  const { mutate: deleteTodo } = useDeleteTodo();
  const { mutate: toggleTodo } = useToggleTodo();
  return (
    <li
      className="
        group relative flex items-center gap-4
        px-5 py-4
        border-b border-(--color-muted)
      "
    >
      {/* Checkbox */}
      <button
        aria-label="Toggle todo"
        onClick={() => toggleTodo(todo.id)}
        className={clsx(
          "relative h-5 w-5 rounded-full border flex items-center justify-center",
          todo.completed
            ? "bg-linear-to-br from-blue-400 to-purple-500 border-none"
            : "border-(--color-muted) hover:border-blue-400",
        )}
      >
        {todo.completed && (
          <svg
            viewBox="0 0 24 24"
            className="h-3 w-3 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Text */}
      <span
        className={clsx(
          "flex-1",
          todo.completed && "line-through text-(--color-muted)",
        )}
      >
        {todo.text}
      </span>

      {/* Delete */}
      <button
        aria-label="Delete todo"
        onClick={() => deleteTodo(todo.id)}
        className="
          absolute right-5
          opacity-0 scale-90
          transition
          group-hover:opacity-100 group-hover:scale-100
        "
      >
        ✕
      </button>
    </li>
  );
}
