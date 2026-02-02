import { TodoSkeleton } from "../todos/ui/TodosSkeleton";
import { TodoHeader } from "../components/TodoHeader";
import { TodoInput } from "../components/TodoInput";
import { TodoList } from "../components/TodoList";
import { FilterBar } from "../components/FilterBar";
import { useFilterStore } from "../store/useFilterStore";
import { useTodosDomain } from "../todos/application/useTodosDomain";

export default function TodoPage() {
  const { filter, setFilter } = useFilterStore();
  const { todos: todos = [], isLoading } = useTodosDomain();

  const visibleTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <main className="relative z-10 flex justify-center px-4">
      <div className="w-full max-w-135 mt-20 space-y-6">
        <TodoHeader />
        <TodoInput />

        {isLoading ? (
          <TodoSkeleton />
        ) : (
          <TodoList
            todos={visibleTodos}
            itemsLeft={visibleTodos.filter((t) => !t.completed).length}
            filter={filter}
            onFilterChange={setFilter}
          />
        )}

        <FilterBar value={filter} onChange={setFilter} />
        <p className="text-center text-sm text-(--color-muted)">
          Drag and drop to reorder list
        </p>
      </div>
    </main>
  );
}
