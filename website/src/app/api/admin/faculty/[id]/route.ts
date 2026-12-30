import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  try {
    const faculty = await prisma.faculty.update({
      where: { id },
      data: {
        name: body.name,
        role: body.role,
        bio: body.bio,
        photoUrl: body.photoUrl || null,
        linkedin: body.linkedin || null,
        order: Number.isFinite(body.order) ? body.order : 0,
      },
    });
    return NextResponse.json(faculty);
  } catch {
    return NextResponse.json({ error: "Faculty not found" }, { status: 404 });
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    await prisma.faculty.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Faculty not found" }, { status: 404 });
  }
}
