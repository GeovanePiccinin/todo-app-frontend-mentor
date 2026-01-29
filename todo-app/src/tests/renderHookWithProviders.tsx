import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";

import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../auth/AuthProvider";
import { ThemeProvider } from "../theme/ThemeProvider";
import { TodoProvider } from "../todos/TodoProvider";
import type { AuthService } from "../auth/types";

const fakeAuthService: AuthService = {
  async login(email) {
    return { id: "1", email };
  },
  async logout() {},
};

export function renderHookWithProviders<T>(hook: () => T) {
  return renderHook(hook, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <MemoryRouter>
        <ThemeProvider>
          <AuthProvider service={fakeAuthService}>
            <TodoProvider>{children}</TodoProvider>
          </AuthProvider>
        </ThemeProvider>
      </MemoryRouter>
    ),
  });
}
