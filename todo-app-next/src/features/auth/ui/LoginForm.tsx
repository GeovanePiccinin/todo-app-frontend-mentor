"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Invalid credentials");
      }

      router.push("/todos");
      router.refresh();
    } catch {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="
        bg-[var(--card)]
        rounded-md
        shadow-xl
        p-6
        space-y-5
      "
    >
      {/* EMAIL */}
      <div className="space-y-2">
        <label className="text-sm text-[var(--text-secondary)]">Email</label>

        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="
            w-full
            px-4
            py-3
            rounded-md
            bg-transparent
            border
            border-[var(--border)]
            text-[var(--text-primary)]
            placeholder:text-[var(--text-secondary)]
            focus:outline-none
            focus:ring-2
            focus:ring-blue-400
            transition
          "
        />
      </div>

      {/* PASSWORD */}
      <div className="space-y-2">
        <label className="text-sm text-[var(--text-secondary)]">Password</label>

        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="
            w-full
            px-4
            py-3
            rounded-md
            bg-transparent
            border
            border-[var(--border)]
            text-[var(--text-primary)]
            placeholder:text-[var(--text-secondary)]
            focus:outline-none
            focus:ring-2
            focus:ring-blue-400
            transition
          "
        />
      </div>

      {error && <p className="text-red-500 text-sm text-center">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="
          w-full
          py-3
          rounded-md
          font-semibold
          text-white
          bg-gradient-to-r
          from-purple-500
          to-blue-500
          hover:opacity-90
          transition
          disabled:opacity-60
        "
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
