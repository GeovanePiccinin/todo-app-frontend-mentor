import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { todoApi as api } from "../infra/todoApi";
import type { Todo } from "../domain/todo.entity";

export function useTodos() {
  return useQuery({
    queryKey: ["todos"],
    queryFn: api.fetchTodos,
  });
}

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.createTodo,

    async onMutate(text: string) {
      await queryClient.cancelQueries({ queryKey: ["todos"] });

      const previous = queryClient.getQueryData<Todo[]>(["todos"]) ?? [];

      const optimisticTodo: Todo = {
        id: `optimistic-${Date.now()}`,
        text,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      queryClient.setQueryData<Todo[]>(
        ["todos"],
        [...previous, optimisticTodo],
      );

      return { previous };
    },

    onError(_, __, context) {
      if (context?.previous) {
        queryClient.setQueryData(["todos"], context.previous);
      }
    },

    onSettled() {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });
}

export function useToggleTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.toggleTodo,

    async onMutate(id: string) {
      await queryClient.cancelQueries({ queryKey: ["todos"] });

      const previous = queryClient.getQueryData<Todo[]>(["todos"]) ?? [];

      const updated = previous.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      );

      queryClient.setQueryData(["todos"], updated);

      return { previous };
    },

    onError(_, __, context) {
      if (context?.previous) {
        queryClient.setQueryData(["todos"], context.previous);
      }
    },

    onSettled() {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });
}

export function useClearCompletedTodos() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.clearCompleted,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });
}
