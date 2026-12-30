import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const placements = await prisma.placement.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json(placements);
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body?.studentName || !body?.company || !body?.role || body?.packageLpa == null || !body?.batchYear) {
    return NextResponse.json(
      { error: "studentName, company, role, packageLpa, and batchYear are required" },
      { status: 400 }
    );
  }

  const placement = await prisma.placement.create({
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

  return NextResponse.json(placement, { status: 201 });
}
