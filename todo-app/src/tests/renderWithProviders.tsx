import { render } from "@testing-library/react";
import { RouterProvider, createMemoryRouter } from "react-router-dom";
import { AuthProvider } from "../auth/AuthProvider";
import { TodoProvider } from "../todos/TodoProvider";
import { ThemeProvider } from "../theme/ThemeProvider";
import { routes } from "../app/routes"; // IMPORTANT: use route objects, not router

type RenderOptions = {
  route?: string;
  authenticated?: boolean;
  theme?: "light" | "dark";
};

export function renderWithProviders({
  route = "/",
  authenticated = false,
}: RenderOptions = {}) {
  const router = createMemoryRouter(routes, {
    initialEntries: [route],
  });

  return render(
    <ThemeProvider>
      <AuthProvider
        initialUser={
          authenticated ? { id: "teste", email: "teste@email.com" } : null
        }
      >
        <TodoProvider>
          <RouterProvider router={router} />
        </TodoProvider>
      </AuthProvider>
    </ThemeProvider>,
  );
}
