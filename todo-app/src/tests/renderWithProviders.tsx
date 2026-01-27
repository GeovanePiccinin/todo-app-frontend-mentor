import { render } from "@testing-library/react";
import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "../auth/AuthProvider";
import { TodoProvider } from "../todos/TodoProvider";
import { router } from "../app/router";

export function renderWithProviders() {
  return render(
    <AuthProvider>
      <TodoProvider>
        <RouterProvider router={router} />
      </TodoProvider>
    </AuthProvider>,
  );
}
