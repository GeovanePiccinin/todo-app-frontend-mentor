import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../../tests/renderWithProviders";

test("user can add and complete a todo", async () => {
  renderWithProviders();

  const input = await screen.findByPlaceholderText(/create a new todo/i);
  await userEvent.type(input, "Write tests{enter}");

  expect(await screen.findByText("Write tests")).toBeInTheDocument();

  const checkbox = screen.getByRole("checkbox");
  await userEvent.click(checkbox);

  expect(screen.getByText("Write tests")).toHaveStyle(
    "text-decoration: line-through",
  );
});

test("user can filter todos by status", async () => {
  renderWithProviders();

  const input = await screen.findByPlaceholderText(/create a new todo/i);

  await userEvent.type(input, "Active task{enter}");
  await userEvent.type(input, "Completed task{enter}");

  const checkboxes = await screen.findAllByRole("checkbox");
  await userEvent.click(checkboxes[1]); // mark second as completed

  // Filter: Active
  await userEvent.click(screen.getByRole("button", { name: /active/i }));

  expect(screen.getByText("Active task")).toBeInTheDocument();
  expect(screen.queryByText("Completed task")).not.toBeInTheDocument();

  // Filter: Completed
  await userEvent.click(screen.getByRole("button", { name: /completed/i }));

  expect(screen.getByText("Completed task")).toBeInTheDocument();
  expect(screen.queryByText("Active task")).not.toBeInTheDocument();
});

test("user can delete a todo", async () => {
  renderWithProviders();

  const input = await screen.findByPlaceholderText(/create a new todo/i);
  await userEvent.type(input, "Task to delete{enter}");

  const todo = await screen.findByText("Task to delete");
  expect(todo).toBeInTheDocument();

  const deleteButton = todo.closest("li")?.querySelector("button");
  expect(deleteButton).toBeTruthy();

  await userEvent.click(deleteButton!);

  expect(screen.queryByText("Task to delete")).not.toBeInTheDocument();
});

test("user can clear completed todos", async () => {
  renderWithProviders();

  const input = await screen.findByPlaceholderText(/create a new todo/i);

  await userEvent.type(input, "Task 1{enter}");
  await userEvent.type(input, "Task 2{enter}");

  const checkboxes = await screen.findAllByRole("checkbox");
  await userEvent.click(checkboxes[0]); // complete first

  await userEvent.click(
    screen.getByRole("button", { name: /clear completed/i }),
  );

  expect(screen.queryByText("Task 1")).not.toBeInTheDocument();
  expect(screen.getByText("Task 2")).toBeInTheDocument();
});

/*
test("shows correct number of remaining items", async () => {
  renderWithProviders();

  const input = await screen.findByPlaceholderText(/create a new todo/i);

  await userEvent.type(input, "Task A{enter}");
  await userEvent.type(input, "Task B{enter}");

  const checkbox = (await screen.findAllByRole("checkbox"))[0];
  await userEvent.click(checkbox);

  expect(screen.getByText(/1 items left/i)).toBeInTheDocument();
});
*/
