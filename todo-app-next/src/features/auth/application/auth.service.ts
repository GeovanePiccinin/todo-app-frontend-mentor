import { prisma } from "@/lib/db";
import bcrypt from "bcrypt";

export async function authenticateUser(email: string, password: string) {
  console.log("authenticateUser in application/auth.service");

  const user = await prisma.user.findUnique({
    where: { email },
  });

  console.log("user", user);

  if (!user) {
    throw new Error("Invalid credentials");
  }

  console.log("Senha fornecida:", password);
  console.log("Hash do banco:", user.password);
  console.log("Comprimento do hash:", user.password.length); // Deve ser 60

  const passwordMatch = await bcrypt.compare(password, user.password);
  console.log("Resultado:", passwordMatch);

  if (!passwordMatch) {
    throw new Error("Invalid credentials");
  }

  return user;
}
