import { act, cleanup } from "@testing-library/react";
import { renderHookWithProviders } from "../../tests/renderHookWithProviders";
import { useTodos } from "../useTodos";
import { resetTodos } from "../api";

describe("useTodos", () => {
  beforeEach(() => {
    localStorage.clear();
    resetTodos();
  });
  afterEach(() => {
    cleanup();
  });
  test("adds a new todo", async () => {
    const { result } = renderHookWithProviders(() => useTodos());

    await act(async () => {
      await result.current.addTodo("Learn testing");
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].text).toBe("Learn testing");
    expect(result.current.todos[0].completed).toBe(false);
  });

  test("toggles a todo", async () => {
    const { result } = renderHookWithProviders(() => useTodos());

    await act(async () => {
      await result.current.addTodo("Toggle me");
    });

    const id = result.current.todos[0].id;

    await act(async () => {
      await result.current.toggleTodo(id);
    });

    expect(result.current.todos[0].completed).toBe(true);
  });

  test("filters todos correctly", async () => {
    const { result } = renderHookWithProviders(() => useTodos());

    await act(async () => {
      await result.current.addTodo("Active task");
      await result.current.addTodo("Completed task");
    });

    console.log(
      "filters todos correctly",
      JSON.stringify(result.current.todos),
    );

    const completedId = result.current.todos[1].id;

    await act(async () => {
      result.current.toggleTodo(completedId);
      result.current.setFilter("active");
    });

    console.log(
      "filters todos correctly after toggling to complete task 2",
      JSON.stringify(result.current.todos),
    );

    expect(result.current.filteredTodos).toHaveLength(1);
    expect(result.current.filteredTodos[0].text).toBe("Active task");

    await act(async () => {
      result.current.setFilter("completed");
    });

    expect(result.current.filteredTodos).toHaveLength(1);
    expect(result.current.filteredTodos[0].text).toBe("Completed task");
  });

  test("clears completed todos", async () => {
    const { result } = renderHookWithProviders(() => useTodos());

    await act(async () => {
      await result.current.addTodo("Task 1");
      await result.current.addTodo("Task 2");
    });

    //console.log("clears completed todos", JSON.stringify(result.current.todos));

    await act(async () => {
      result.current.toggleTodo(result.current.todos[0].id);
    });

    await act(async () => {
      await result.current.clearCompleted();
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].text).toBe("Task 2");
  });
});
