"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { clearCompleted } from "@/app/(protected)/todos/actions";
import { useTransition } from "react";

type Props = {
  currentFilter: string;
  activeCount: number;
};

export default function FilterBar({ currentFilter, activeCount }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function setFilter(filter: string) {
    const params = new URLSearchParams(searchParams);
    params.set("filter", filter);
    router.push(`/todos?${params.toString()}`);
  }

  return (
    <div className="bg-[var(--card)] rounded-md shadow-md p-5 text-sm text-[var(--text-secondary)] flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* LEFT */}
      <span>{activeCount} items left</span>

      {/* CENTER FILTERS */}
      <div className="flex gap-4 font-semibold">
        <button
          onClick={() => setFilter("all")}
          className={currentFilter === "all" ? "text-blue-500" : ""}
        >
          All
        </button>

        <button
          onClick={() => setFilter("active")}
          className={currentFilter === "active" ? "text-blue-500" : ""}
        >
          Active
        </button>

        <button
          onClick={() => setFilter("completed")}
          className={currentFilter === "completed" ? "text-blue-500" : ""}
        >
          Completed
        </button>
      </div>

      {/* RIGHT */}
      <button
        onClick={() => startTransition(() => clearCompleted())}
        className="hover:text-red-500 transition"
      >
        Clear Completed
      </button>
    </div>
  );
}
