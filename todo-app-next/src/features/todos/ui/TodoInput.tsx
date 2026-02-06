"use client";

import { useState, useTransition } from "react";
import { createTodo } from "@/app/(protected)/todos/actions";

export default function TodoInput() {
  const [text, setText] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;

    startTransition(() => {
      createTodo(text);
    });

    setText("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center bg-[var(--card)] p-5 rounded-md shadow-md"
    >
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Create a new todo..."
        className="w-full bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
      />
    </form>
  );
}
