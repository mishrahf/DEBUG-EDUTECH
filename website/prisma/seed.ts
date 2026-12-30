import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminUsername = process.env.ADMIN_SEED_USERNAME || "admin";
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || "ChangeMe123!";

  const passwordHash = await bcrypt.hash(adminPassword, 10);
  await prisma.admin.upsert({
    where: { username: adminUsername },
    update: {},
    create: { username: adminUsername, passwordHash },
  });
  console.log(`Admin user ready: ${adminUsername} / (see ADMIN_SEED_PASSWORD in .env)`);

  const facultyCount = await prisma.faculty.count();
  if (facultyCount === 0) {
    await prisma.faculty.createMany({
      data: [
        {
          name: "Ananya Rao",
          role: "Lead Instructor, Forward Deployed Engineering",
          bio: "Ananya spent 7 years deploying and customizing enterprise software directly at client sites before moving into teaching. She focuses on the blend of engineering, client communication, and rapid problem-solving that defines FDE work.",
          order: 1,
        },
        {
          name: "Rohit Malhotra",
          role: "Instructor, Systems & Integrations",
          bio: "Rohit has built internal tools and client-facing integrations for mid-size SaaS companies. He teaches the systems-design and API-integration modules of the FDE program.",
          order: 2,
        },
        {
          name: "Priya Nair",
          role: "Instructor, Client Engineering & Communication",
          bio: "Priya mentors students on the consulting and communication side of forward deployed work — scoping problems with clients, running demos, and translating business needs into technical specs.",
          order: 3,
        },
      ],
    });
    console.log("Seeded placeholder faculty.");
  }

  const placementCount = await prisma.placement.count();
  if (placementCount === 0) {
    await prisma.placement.createMany({
      data: [
        {
          studentName: "Student Name (placeholder)",
          company: "Company Name (placeholder)",
          role: "Forward Deployed Engineer",
          packageLpa: 12,
          batchYear: 2025,
          testimonial: "This is placeholder placement data. Replace it with real outcomes from the admin dashboard.",
          order: 1,
        },
        {
          studentName: "Student Name (placeholder)",
          company: "Company Name (placeholder)",
          role: "Associate FDE",
          packageLpa: 9.5,
          batchYear: 2025,
          testimonial: "This is placeholder placement data. Replace it with real outcomes from the admin dashboard.",
          order: 2,
        },
      ],
    });
    console.log("Seeded placeholder placements.");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
