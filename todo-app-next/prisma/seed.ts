import { prisma } from "@/lib/db";
import bcrypt from "bcrypt";

const hashedPassword = await bcrypt.hash("teste123456", 10);

async function main() {
  await prisma.user.upsert({
    where: { email: "teste@email.com" },
    update: {},
    create: {
      email: "teste@email.com",
      password: hashedPassword,
    },
  });

  console.log("Seed complete");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
