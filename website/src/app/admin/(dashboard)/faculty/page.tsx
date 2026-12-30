import { prisma } from "@/lib/prisma";
import FacultyManager from "./FacultyManager";

export default async function AdminFacultyPage() {
  const faculty = await prisma.faculty.findMany({ orderBy: { order: "asc" } });
  return <FacultyManager initialFaculty={faculty} />;
}
