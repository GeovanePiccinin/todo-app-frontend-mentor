"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";

export async function createTodo(text: string) {
  const user = await getCurrentUser();
  if (!user) return;

  await prisma.todo.create({
    data: {
      text,
      userId: user.id,
    },
  });

  revalidatePath("/todos");
}

export async function toggleTodo(id: string) {
  const user = await getCurrentUser();
  if (!user) return;

  const todo = await prisma.todo.findUnique({ where: { id } });
  if (!todo || todo.userId !== user.id) return;

  await prisma.todo.update({
    where: { id },
    data: { completed: !todo.completed },
  });

  revalidatePath("/todos");
}

export async function deleteTodo(id: string) {
  const user = await getCurrentUser();
  if (!user) return;

  await prisma.todo.delete({
    where: { id },
  });

  revalidatePath("/todos");
}

export async function clearCompleted() {
  const user = await getCurrentUser();
  if (!user) return;

  await prisma.todo.deleteMany({
    where: {
      userId: user.id,
      completed: true,
    },
  });

  revalidatePath("/todos");
}
