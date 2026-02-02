import { act, waitFor } from "@testing-library/react";
import {
  createTestQueryClient,
  renderHookWithClient,
} from "../../tests/renderHookWithClient";
import {
  useTodos,
  useCreateTodo,
  useToggleTodo,
  useClearCompletedTodos,
} from "../hooks/useTodos";
import { todoApi } from "../infra/todoApi";

function useTodosTestHarness() {
  return {
    query: useTodos(),
    create: useCreateTodo(),
    toggle: useToggleTodo(),
    clear: useClearCompletedTodos(),
  };
}

function setup() {
  const queryClient = createTestQueryClient();

  const utils = renderHookWithClient(() => useTodosTestHarness(), queryClient);

  return { ...utils, queryClient };
}

describe("useTodos (integration with React Query)", () => {
  beforeEach(() => {
    localStorage.clear();
    todoApi.resetTodos();
  });

  test("adds a new todo", async () => {
    const { result } = setup();

    await act(async () => {
      await result.current.create.mutateAsync("Learn testing");
    });

    await waitFor(() => {
      expect(result.current.query.data).toHaveLength(1);
    });

    expect(result.current.query.data?.[0]).toMatchObject({
      text: "Learn testing",
      completed: false,
    });
  });

  test("toggles a todo", async () => {
    const { result } = setup();

    await act(async () => {
      await result.current.create.mutateAsync("Toggle me");
    });

    await waitFor(() => {
      expect(result.current.query.data).toHaveLength(1);
    });

    const id = result.current.query.data![0].id;

    await act(async () => {
      await result.current.toggle.mutateAsync(id);
    });

    await waitFor(() => {
      expect(result.current.query.data![0].completed).toBe(true);
    });
  });

  test("clears completed todos", async () => {
    const { result } = setup();

    await act(async () => {
      await result.current.create.mutateAsync("Task 1");
      await result.current.create.mutateAsync("Task 2");
    });

    await waitFor(() => {
      expect(result.current.query.data).toHaveLength(2);
    });

    const id = result.current.query.data![0].id;

    await act(async () => {
      await result.current.toggle.mutateAsync(id);
    });

    await waitFor(() => {
      expect(result.current.query.data![0].completed).toBe(true);
    });

    await act(async () => {
      await result.current.clear.mutateAsync();
    });

    await waitFor(() => {
      expect(result.current.query.data).toHaveLength(1);
    });

    expect(result.current.query.data![0].text).toBe("Task 2");
  });
});
