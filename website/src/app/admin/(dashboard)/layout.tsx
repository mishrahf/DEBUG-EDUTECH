import Link from "next/link";
import { redirect } from "next/navigation";
import LogoutButton from "../LogoutButton";
import { getAdminSession } from "@/lib/auth";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-border bg-surface p-4">
        <div className="text-sm font-bold">DEBUG EDUTECH</div>
        <div className="text-xs text-foreground/50">Admin Dashboard</div>
        <nav className="mt-6 flex flex-col gap-1 text-sm">
          <Link href="/admin" className="rounded px-2 py-1.5 hover:bg-background">Overview</Link>
          <Link href="/admin/faculty" className="rounded px-2 py-1.5 hover:bg-background">Faculty</Link>
          <Link href="/admin/placements" className="rounded px-2 py-1.5 hover:bg-background">Placements</Link>
          <Link href="/admin/settings" className="rounded px-2 py-1.5 hover:bg-background">Settings</Link>
          <Link href="/" className="rounded px-2 py-1.5 hover:bg-background">View Site</Link>
        </nav>
        <div className="mt-8">
          <LogoutButton />
        </div>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
