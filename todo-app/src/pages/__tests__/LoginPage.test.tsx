import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RenderWithProviders } from "../../tests/RenderWithProviders";

test("user can log in with valid credentials", async () => {
  RenderWithProviders({ route: "/login", authenticated: false });

  await userEvent.type(
    await screen.findByPlaceholderText(/email/i),
    "teste@email.com",
  );

  await userEvent.type(
    await screen.findByPlaceholderText(/password/i),
    "teste123456",
  );

  await userEvent.click(screen.getByRole("button", { name: /login/i }));

  // Assert navigation to Todo page
  expect(
    await screen.findByPlaceholderText(/create a new todo/i),
  ).toBeInTheDocument();
});

test("shows error on invalid credentials", async () => {
  RenderWithProviders({ route: "/login" });

  await userEvent.type(
    await screen.findByPlaceholderText(/email/i),
    "wrong@test.com",
  );

  await userEvent.type(
    await screen.findByPlaceholderText(/password/i),
    "wrong",
  );

  await userEvent.click(screen.getByRole("button", { name: /login/i }));

  expect(
    await screen.findByText(/invalid email or password/i),
  ).toBeInTheDocument();
});
