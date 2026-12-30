import { prisma } from "@/lib/prisma";
import PlacementsManager from "./PlacementsManager";

export default async function AdminPlacementsPage() {
  const placements = await prisma.placement.findMany({ orderBy: { order: "asc" } });
  return <PlacementsManager initialPlacements={placements} />;
}
