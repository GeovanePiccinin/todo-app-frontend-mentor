import {
  useTodos,
  useCreateTodo,
  useToggleTodo,
  useClearCompletedTodos,
} from "../hooks/useTodos";
import { useDeleteTodo } from "../hooks/useTodos";

export function useTodosDomain() {
  const query = useTodos();
  const create = useCreateTodo();
  const toggle = useToggleTodo();
  const clear = useClearCompletedTodos();
  const deleteTodo = useDeleteTodo();

  return {
    todos: query.data ?? [],
    isLoading: query.isLoading,
    createTodo: create.mutateAsync,
    toggleTodo: toggle.mutateAsync,
    clearCompleted: clear.mutateAsync,
    deleteTodo: deleteTodo.mutateAsync,
  };
}
