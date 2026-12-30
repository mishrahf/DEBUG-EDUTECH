import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const settings = await prisma.settings.findUnique({ where: { id: "site" } });
  return NextResponse.json({ logoUrl: settings?.logoUrl ?? null });
}

export async function PUT(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const logoUrl = typeof body?.logoUrl === "string" ? body.logoUrl : null;

  const settings = await prisma.settings.upsert({
    where: { id: "site" },
    update: { logoUrl },
    create: { id: "site", logoUrl },
  });

  return NextResponse.json({ logoUrl: settings.logoUrl });
}
