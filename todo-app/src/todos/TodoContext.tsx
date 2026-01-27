import { createContext } from "react";
import type { Todo, TodoFilter } from "./types";

export interface TodoContextValue {
  todos: Todo[];
  filter: TodoFilter;
  filteredTodos: Todo[];
  isLoading: boolean;

  setFilter(filter: TodoFilter): void;
  addTodo(text: string): Promise<void>;
  toggleTodo(id: string): Promise<void>;
  deleteTodo(id: string): Promise<void>;
  clearCompleted(): Promise<void>;
}
export const TodoContext = createContext<TodoContextValue | null>(null);
