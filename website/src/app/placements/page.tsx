import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/motion/Reveal";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function PlacementsPage() {
  const placements = await prisma.placement.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <Reveal>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Placements</h1>
              <p className="mt-3 max-w-2xl text-foreground/70">
                Real outcomes from FDE graduates, published and maintained by the DEBUG EDUTECH team.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          {placements.length === 0 ? (
            <p className="text-foreground/60">Placement records will appear here once added by the admin.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {placements.map((placement, i) => (
                <Reveal key={placement.id} delay={(i % 3) * 0.08}>
                  <div className="glass glow-border h-full rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center gap-3">
                      {placement.photoUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={placement.photoUrl} alt={placement.studentName} className="h-12 w-12 rounded-full object-cover" />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-dark text-sm font-bold text-white">
                          {placement.studentName.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                        </div>
                      )}
                      <div className="flex flex-1 items-center justify-between">
                        <h3 className="font-semibold">{placement.studentName}</h3>
                        <span className="terminal-chip text-xs text-foreground/50">{placement.batchYear}</span>
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-brand">{placement.role} @ {placement.company}</p>
                    <p className="mt-1 text-sm font-semibold text-foreground/80">₹{placement.packageLpa} LPA</p>
                    {placement.testimonial && (
                      <p className="mt-3 text-sm italic text-foreground/70">&ldquo;{placement.testimonial}&rdquo;</p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
