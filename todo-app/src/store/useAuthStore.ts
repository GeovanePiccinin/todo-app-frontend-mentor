import { create } from "zustand";
import type { User, AuthService } from "../auth/types";
import { httpAuthService } from "../auth/HttpAuthService";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;

  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;

  setUser: (user: User | null) => void; // útil para bootstrap
}

export const createAuthStore = (service: AuthService = httpAuthService) =>
  create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,

    setUser: (user) =>
      set({
        user,
        isAuthenticated: Boolean(user),
      }),

    login: async (email, password) => {
      const user = await service.login(email, password);

      set({
        user,
        isAuthenticated: true,
      });
    },

    logout: async () => {
      await service.logout();

      set({
        user: null,
        isAuthenticated: false,
      });
    },
  }));

// Store padrão
export const useAuthStore = createAuthStore();
