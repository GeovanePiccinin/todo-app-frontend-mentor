import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider, createMemoryRouter } from "react-router-dom";
import { render } from "@testing-library/react";
import { routes } from "../app/routes";
import { useAuthStore } from "../store/useAuthStore";

type RenderOptions = {
  route?: string;
  authenticated?: boolean;
  theme?: "light" | "dark";
};

export function RenderWithProviders({
  route = "/",
  authenticated = false,
}: RenderOptions = {}) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  if (authenticated) {
    useAuthStore.setState({
      user: { id: "1", email: "test@email.com" },
      isAuthenticated: true,
    });
  }

  const router = createMemoryRouter(routes, {
    initialEntries: [route],
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}
