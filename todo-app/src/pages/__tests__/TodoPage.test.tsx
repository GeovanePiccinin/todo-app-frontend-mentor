import { screen, within, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RenderWithProviders } from "../../tests/renderWithProviders";

test("user can add and complete a todo", async () => {
  RenderWithProviders({ route: "/", authenticated: true });

  const input = await screen.findByPlaceholderText(/create a new todo/i);
  await userEvent.type(input, "Write tests{enter}");

  const todoText = await screen.findByText("Write tests");
  const todoItem = todoText.closest("li")!;
  const toggle = within(todoItem).getByLabelText("Toggle todo");

  await userEvent.click(toggle);

  await waitFor(() => {
    expect(todoText).toHaveClass("line-through");
  });
});

test("user can filter todos by status", async () => {
  RenderWithProviders({ route: "/", authenticated: true });

  const input = await screen.findByPlaceholderText(/create a new todo/i);

  // Add Active task
  await userEvent.type(input, "Active task{enter}");
  await screen.findByText("Active task");

  // Add Completed task
  await userEvent.type(input, "Completed task{enter}");
  await screen.findByText("Completed task");

  // Toggle second todo
  const completedTodo = await screen.findByText("Completed task");
  const completedItem = completedTodo.closest("li")!;
  const toggle = within(completedItem).getByLabelText("Toggle todo");

  await userEvent.click(toggle);

  // 🔑 WAIT for toggle to be reflected
  await waitFor(() => {
    expect(screen.getByText("Completed task")).toHaveClass("line-through");
  });

  // Filter active
  await userEvent.click(screen.getByRole("button", { name: /^active$/i }));

  await waitFor(() => {
    expect(screen.getByText("Active task")).toBeInTheDocument();
    expect(screen.queryByText("Completed task")).not.toBeInTheDocument();
  });

  // Filter completed
  await userEvent.click(screen.getByRole("button", { name: /^completed$/i }));

  await waitFor(() => {
    expect(screen.getByText("Completed task")).toBeInTheDocument();
    expect(screen.queryByText("Active task")).not.toBeInTheDocument();
  });
});

test("user can delete a todo", async () => {
  RenderWithProviders({ route: "/", authenticated: true });

  const input = await screen.findByPlaceholderText(/create a new todo/i);
  await userEvent.type(input, "Task to delete{enter}");

  const todoText = await screen.findByText("Task to delete");
  const deleteButton = within(todoText.closest("li")!).getByLabelText(
    "Delete todo",
  );

  await userEvent.click(deleteButton);

  await waitFor(() => {
    expect(screen.queryByText("Task to delete")).not.toBeInTheDocument();
  });
});

test("user can clear completed todos", async () => {
  RenderWithProviders({ route: "/", authenticated: true });

  const input = await screen.findByPlaceholderText(/create a new todo/i);

  // Add Active task
  await userEvent.type(input, "Task 1{enter}");
  await screen.findByText("Task 1");

  // Add Completed task
  await userEvent.type(input, "Task 2{enter}");
  await screen.findByText("Task 2");

  // Toggle second todo
  const completedTodo = await screen.findByText("Task 1");
  const completedItem = completedTodo.closest("li")!;
  const toggle = within(completedItem).getByLabelText("Toggle todo");

  await userEvent.click(toggle);

  const footer = screen.getByText(/items left/i).closest("footer")!;
  const clearButton = within(footer).getByText(/clear completed/i);

  await userEvent.click(clearButton);

  await waitFor(() => {
    expect(screen.queryByText("Task 1")).not.toBeInTheDocument();
    expect(screen.getByText("Task 2")).toBeInTheDocument();
  });
});
