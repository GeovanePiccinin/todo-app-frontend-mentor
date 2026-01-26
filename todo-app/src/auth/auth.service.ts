import type { User } from "./types";

export async function loginRequest(
  email: string,
  password: string,
): Promise<User> {
  await new Promise((res) => setTimeout(res, 800));
  if (email === "teste@email.com" && password === "teste123456") {
    return { id: "1", email };
  }
  throw new Error("Invalid credentials");
}
