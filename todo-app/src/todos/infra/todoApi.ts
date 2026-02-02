import type { Todo } from "../domain/todo.entity";
import * as service from "../domain/todo.service";

let todos: Todo[] = [];

/* function delay(ms = 5000) {
  return new Promise((resolve) => setTimeout(resolve, ms));
} */

export const todoApi = {
  fetchTodos: async () => {
    //delay()
    return todos;
  },

  createTodo: async (text: string) => {
    todos = service.addTodo(todos, text);
    return todos;
  },

  toggleTodo: async (id: string) => {
    todos = service.toggleTodo(todos, id);
    return todos;
  },

  deleteTodo: async (id: string) => {
    todos = service.deleteTodo(todos, id);
    return todos;
  },

  clearCompleted: async () => {
    todos = service.clearCompleted(todos);
    return todos;
  },

  resetTodos: () => {
    todos = [];
  },
};
