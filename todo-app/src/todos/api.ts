import type { Todo } from "./types";

let todos: Todo[] = [];

function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const todoApi = {
  async fetchTodos(): Promise<Todo[]> {
    await delay();
    return [...todos];
  },

  async createTodo(text: string): Promise<Todo> {
    await delay();
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    todos.push(newTodo);
    return newTodo;
  },
  async toggleTodo(id: string): Promise<Todo> {
    await delay();
    const todo = todos.find((t) => t.id === id);
    if (!todo) throw new Error("Todo not found");
    todo.completed = !todo.completed;
    return { ...todo };
  },
  async deleteTodo(id: string): Promise<void> {
    await delay();
    todos = todos.filter((t) => t.id !== id);
  },
  async clearCompleted(): Promise<void> {
    await delay();
    todos = todos.filter((t) => !t.completed);
  },
};
