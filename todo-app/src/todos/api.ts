import type { Todo } from "./types";

let todos: Todo[] = [];

export function resetTodos() {
  todos = [];
}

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
    console.log("toggling todo: " + id);
    console.log("todos: " + JSON.stringify(todos));

    //await delay();

    console.log("after delay");

    const todo = todos.find((t) => t.id === id);

    console.log("todo found: " + todo);

    if (!todo) throw new Error("Todo not found");
    todo.completed = !todo.completed;

    console.log("todos em api", JSON.stringify(todos));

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
