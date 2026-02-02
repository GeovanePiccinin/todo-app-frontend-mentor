import { useState, type FormEvent } from "react";
import { useTodosDomain } from "../todos/application/useTodosDomain";

export function TodoInput() {
  const { createTodo } = useTodosDomain();
  const [text, setText] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    createTodo(text.trim());
    setText("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-4 rounded-md bg-(--color-surface) px-5 py-4 shadow"
    >
      <span className="h-5 w-5 rounded-full border border-(--color-muted)" />

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="create a new todo"
        className="flex-1 bg-transparent outline-none placeholder:text-(--color-muted)"
      />
    </form>
  );
}
