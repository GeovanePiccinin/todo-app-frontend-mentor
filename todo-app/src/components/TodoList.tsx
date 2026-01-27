import { TodoItem } from "./TodoItem";
import { TodoFooter } from "./TodoFooter";
import type { Todo, TodoFilter } from "../todos/types";

type TodoListProps = {
  todos: Todo[];
  itemsLeft: number;
  filter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onClearCompleted: () => void;
};

export function TodoList({
  todos,
  itemsLeft,
  filter,
  onFilterChange,
  onToggle,
  onDelete,
  onClearCompleted,
}: TodoListProps) {
  return (
    <section className="overflow-hidden rounded-md bg-(--color-surface) shadow">
      <ul>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>

      <TodoFooter
        itemsLeft={itemsLeft}
        filter={filter}
        onFilterChange={onFilterChange}
        onClearCompleted={onClearCompleted}
      />
    </section>
  );
}
