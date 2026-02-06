"use client";

import { Todo } from "@prisma/client";
import TodoItem from "./TodoItem";

export default function TodoList({ todos }: { todos: Todo[] }) {
  return (
    <div className="bg-[var(--card)] rounded-md shadow-xl divide-y divide-[var(--border)]">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}

      {todos.length === 0 && (
        <p className="p-6 text-center text-[var(--text-secondary)]">
          No todos yet
        </p>
      )}
    </div>
  );
}
