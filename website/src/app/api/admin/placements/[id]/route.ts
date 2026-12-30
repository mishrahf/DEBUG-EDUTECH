import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid body" }, { status: 400 });

  try {
    const placement = await prisma.placement.update({
      where: { id },
      data: {
        studentName: body.studentName,
        company: body.company,
        role: body.role,
        packageLpa: Number(body.packageLpa),
        batchYear: Number(body.batchYear),
        photoUrl: body.photoUrl || null,
        testimonial: body.testimonial || null,
        order: Number.isFinite(body.order) ? body.order : 0,
      },
    });
    return NextResponse.json(placement);
  } catch {
    return NextResponse.json({ error: "Placement not found" }, { status: 404 });
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    await prisma.placement.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Placement not found" }, { status: 404 });
  }
}
