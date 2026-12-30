import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const faculty = await prisma.faculty.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(faculty);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body?.name || !body?.role || !body?.bio) {
    return NextResponse.json({ error: "name, role, and bio are required" }, { status: 400 });
  }

  const faculty = await prisma.faculty.create({
    data: {
      name: body.name,
      role: body.role,
      bio: body.bio,
      photoUrl: body.photoUrl || null,
      linkedin: body.linkedin || null,
      order: Number.isFinite(body.order) ? body.order : 0,
    },
  });

  return NextResponse.json(faculty, { status: 201 });
}
