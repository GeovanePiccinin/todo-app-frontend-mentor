import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../../tests/renderWithProviders";

test("user can log in with valied credentials", async () => {
  renderWithProviders();
  await userEvent.type(
    await screen.findByPlaceholderText(/email/i),
    "teste@email.com",
  );
  await userEvent.type(
    await screen.findByPlaceholderText(/password/i),
    "teste123456",
  );
  await userEvent.click(screen.getByRole("button", { name: /login/i }));
  expect(await screen.findByText(/add/i)).toBeInTheDocument();
});

test("shows error on invalid credentials", async () => {
  renderWithProviders();

  await userEvent.type(
    await screen.findByPlaceholderText(/email/i),
    "wrong@test.com",
  );
  await userEvent.type(screen.getByPlaceholderText(/password/i), "wrong");

  await userEvent.click(screen.getByRole("button", { name: /login/i }));

  expect(
    await screen.findByText(/invalid email or password/i),
  ).toBeInTheDocument();
});
