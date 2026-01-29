import type { AuthService } from "./types";
// auth/HttpAuthService.ts
export const httpAuthService: AuthService = {
  async login(email: string, password: string) {
    await new Promise((res) => setTimeout(res, 800));
    if (email === "teste@email.com" && password === "teste123456") {
      return { id: "1", email };
    }
    throw new Error("Invalid credentials");
  },

  async logout() {
    const res = await fetch("/logout", {
      method: "POST",
    });
    if (!res.ok) throw new Error("Invalid credentials");
  },
};
