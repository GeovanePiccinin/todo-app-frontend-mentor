import type { Todo } from "./types";

export async function fetchTodos(): Promise<Todo[]> {
  await new Promise((res) => setTimeout(res, 300));
  return [];
}

export async function createTodo(text: string): Promise<Todo> {
  return {
    id: crypto.randomUUID(),
    text,
    completed: false,
  };
}
