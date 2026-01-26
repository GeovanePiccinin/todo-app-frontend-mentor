import { useState } from "react";
import { loginRequest } from "./auth.service";
import type { User } from "./types";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  async function login(email: string, password: string) {
    const user = await loginRequest(email, password);
    setUser(user);
  }
  function logout() {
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
