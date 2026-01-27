import { useState, type FormEvent } from "react";

type TodoInputProps = {
  onAdd: (text: string) => Promise<void>;
};

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    await onAdd(text.trim());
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
        placeholder="Create a new todo..."
        className="flex-1 bg-transparent outline-none placeholder:text-(--color-muted)"
      />
    </form>
  );
}
