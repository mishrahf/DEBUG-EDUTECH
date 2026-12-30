// Runs on every production start: creates the first admin, never changes an existing one.
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

try {
  if ((await prisma.admin.count()) === 0) {
    const username = process.env.ADMIN_SEED_USERNAME?.trim() || "admin";
    const password = process.env.ADMIN_SEED_PASSWORD;

    if (!password || password === "ChangeMe123!") {
      console.warn("No admin user created: set ADMIN_SEED_PASSWORD to a private password and restart.");
    } else {
      await prisma.admin.create({ data: { username, passwordHash: await bcrypt.hash(password, 10) } });
      console.log(`Created admin user "${username}".`);
    }
  }
} finally {
  await prisma.$disconnect();
}
