import { prisma } from "@/lib/prisma";

export default async function AdminOverviewPage() {
  const [facultyCount, placementCount] = await Promise.all([
    prisma.faculty.count(),
    prisma.placement.count(),
  ]);

  return (
    <div>
      <h1 className="text-xl font-bold">Overview</h1>
      <p className="mt-1 text-sm text-foreground/60">
        Manage faculty profiles and placement records shown on the public site.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="text-3xl font-bold text-brand">{facultyCount}</div>
          <div className="mt-1 text-sm text-foreground/60">Faculty profiles</div>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="text-3xl font-bold text-brand">{placementCount}</div>
          <div className="mt-1 text-sm text-foreground/60">Placement records</div>
        </div>
      </div>
    </div>
  );
}
