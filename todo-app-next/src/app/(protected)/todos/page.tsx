export const dynamic = "force-dynamic";

import { AppContainer } from "@/app/components/layout/AppContainer";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import TodoList from "@/features/todos/ui/TodoList";
import TodoInput from "@/features/todos/ui/TodoInput";
import ThemeToggle from "@/app/components/layout/ThemeToggle";
import FilterBar from "@/features/todos/ui/FilterBar";
import LogoutButton from "@/features/auth/ui/LogoutButton";

export default async function TodosPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const user = await getCurrentUser();

  if (!user) redirect("/login");

  const params = await searchParams;
  const filter = params?.filter ?? "all";

  const todos = await prisma.todo.findMany({
    where: {
      userId: user.id,
      ...(filter === "active" && { completed: false }),
      ...(filter === "completed" && { completed: true }),
    },
    orderBy: { createdAt: "desc" },
  });

  const totalActive = await prisma.todo.count({
    where: {
      userId: user.id,
      completed: false,
    },
  });

  return (
    <AppContainer>
      <header className="flex items-center justify-between">
        <h1 className="text-white text-3xl font-bold tracking-[0.5em]">TODO</h1>
        <div className="flex items-center gap-4">
          <LogoutButton />
          <ThemeToggle />
        </div>
      </header>

      <TodoInput />
      <TodoList todos={todos} />
      <FilterBar currentFilter={filter} activeCount={totalActive} />
    </AppContainer>
  );
}
