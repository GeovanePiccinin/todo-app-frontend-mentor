import { useMemo, useState, useEffect } from "react";
import type { TodoFilter, Todo } from "./types";
import { TodoContext } from "./TodoContext";
import { todoApi } from "./api";

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    todoApi.fetchTodos().then((data) => {
      setTodos(data);
      setIsLoading(false);
    });
  }, []);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "active":
        return todos.filter((t) => !t.completed);
      case "completed":
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  async function addTodo(title: string) {
    const newTodo = await todoApi.createTodo(title);
    setTodos((prev) => [...prev, newTodo]);
  }

  async function toggleTodo(id: string) {
    console.log("todo em toggleTodo context", id);

    const updated = await todoApi.toggleTodo(id);
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function deleteTodo(id: string) {
    await todoApi.deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  async function clearCompleted() {
    await todoApi.clearCompleted();
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  const value = useMemo(
    () => ({
      todos,
      filter,
      filteredTodos,
      isLoading,
      setFilter,
      addTodo,
      toggleTodo,
      deleteTodo,
      clearCompleted,
    }),
    [todos, filter, filteredTodos, isLoading],
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}
