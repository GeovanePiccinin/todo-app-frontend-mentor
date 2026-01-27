import { useState } from "react";
import { useTodos } from "../todos/useTodos";

export default function TodoPage() {
  const {
    filteredTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    setFilter,
    filter,
    isLoading,
  } = useTodos();

  const [text, setText] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    await addTodo(text.trim());
    setText("");
  }

  if (isLoading) {
    return <p className="page">Loading…</p>;
  }

  return (
    <main className="page">
      <div className="card" style={{ width: "100%", maxWidth: 500 }}>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", gap: "0.5rem" }}
        >
          <input
            className="input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Create a new todo…"
          />
          <button className="btn btn-primary">Add</button>
        </form>

        <ul style={{ marginTop: "1rem", display: "grid", gap: "0.5rem" }}>
          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className="card"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <label style={{ display: "flex", gap: "0.5rem" }}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                  }}
                >
                  {todo.text}
                </span>
              </label>

              <button
                className="btn text-danger"
                onClick={() => deleteTodo(todo.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        <footer
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "1rem",
          }}
        >
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {(["all", "active", "completed"] as const).map((f) => (
              <button
                key={f}
                className={`btn ${filter === f ? "btn-primary" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <button className="btn" onClick={clearCompleted}>
            Clear completed
          </button>
        </footer>
      </div>
    </main>
  );
}
