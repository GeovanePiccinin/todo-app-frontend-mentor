"use client";

import { Todo } from "@prisma/client";
import { toggleTodo, deleteTodo } from "@/app/(protected)/todos/actions";
import { useTransition } from "react";
import Image from "next/image";

export default function TodoItem({ todo }: { todo: Todo }) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex items-center justify-between px-5 py-4">
      <button
        onClick={() => startTransition(() => toggleTodo(todo.id))}
        className="flex items-center gap-4 text-[var(--text-primary)]"
      >
        <div className="w-5 h-5 border border-[var(--border)] rounded-full flex items-center justify-center">
          {todo.completed && (
            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-white text-xs">
              ✓
            </div>
          )}
        </div>

        <span
          className={`${
            todo.completed ? "line-through text-[var(--text-secondary)]" : ""
          }`}
        >
          {todo.text}
        </span>
      </button>

      <button
        onClick={() => startTransition(() => deleteTodo(todo.id))}
        className="text-[var(--text-secondary)] hover:text-red-500"
      >
        ✕
      </button>
    </div>
  );
}
