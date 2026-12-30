import { prisma } from "@/lib/prisma";

export async function getSiteSettings() {
  const settings = await prisma.settings.findUnique({ where: { id: "site" } });
  return { logoUrl: settings?.logoUrl ?? null };
}
