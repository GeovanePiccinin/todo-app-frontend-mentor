import { TodoHeader } from "../components/TodoHeader";
import { TodoInput } from "../components/TodoInput";
import { TodoList } from "../components/TodoList";
import { TodoFooter } from "../components/TodoFooter";
import { FilterBar } from "../components/FilterBar";
import { useTodos } from "../todos/useTodos";

export default function TodoPage() {
  const {
    filteredTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    setFilter,
    filter,
  } = useTodos();

  return (
    <main className="relative z-10 flex justify-center px-4">
      <div className="w-full max-w-135 mt-20 space-y-6">
        <TodoHeader />

        <TodoInput onAdd={addTodo} />

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        <TodoFooter
          itemsLeft={filteredTodos.filter((t) => !t.completed).length}
          onClearCompleted={clearCompleted}
        />

        <FilterBar value={filter} onChange={setFilter} />

        <p className="text-center text-sm text-(--color-muted)">
          Drag and drop to reorder list
        </p>
      </div>
    </main>
  );
}
