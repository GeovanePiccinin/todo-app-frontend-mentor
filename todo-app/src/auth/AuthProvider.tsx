import { useState } from "react";
import type { User } from "./types";
import { AuthContext } from "./AuthContext";
import type { AuthService } from "./types";
import { httpAuthService } from "./HttpAuthService";

type AuthProviderProps = {
  children: React.ReactNode;
  service?: AuthService;
  initialUser?: User | null; // 👈 add this
};

export function AuthProvider({
  children,
  initialUser = null,
  service = httpAuthService,
}: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(initialUser);
  async function login(email: string, password: string) {
    const user = await service.login(email, password);
    setUser(user);
  }
  async function logout() {
    await service.logout();
    setUser(null);
  }
  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated: Boolean(user) }}
    >
      {children}
    </AuthContext.Provider>
  );
}
