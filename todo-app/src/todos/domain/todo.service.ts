import type { Todo } from "./todo.entity";
import { TodoNotFoundError } from "./todo.errors";

export function addTodo(todos: Todo[], text: string): Todo[] {
  if (!text.trim()) return todos;

  return [
    ...todos,
    {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    },
  ];
}

export function deleteTodo(todos: Todo[], id: string): Todo[] {
  const exists = todos.some((t) => t.id === id);
  if (!exists) throw new TodoNotFoundError();
  return todos.filter((t) => t.id !== id);
}

export function toggleTodo(todos: Todo[], id: string): Todo[] {
  let found = false;

  const updated = todos.map((t) => {
    if (t.id === id) {
      found = true;
      return { ...t, completed: !t.completed };
    }
    return t;
  });

  if (!found) throw new TodoNotFoundError();

  return updated;
}

export function clearCompleted(todos: Todo[]): Todo[] {
  return todos.filter((t) => !t.completed);
}
