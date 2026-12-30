import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/motion/Reveal";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function FacultyPage() {
  const faculty = await prisma.faculty.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <Reveal>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Faculty</h1>
              <p className="mt-3 max-w-2xl text-foreground/70">
                Mentors with real forward-deployed and client-facing engineering experience, teaching the FDE program.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          {faculty.length === 0 ? (
            <p className="text-foreground/60">Faculty profiles will appear here once added by the admin.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {faculty.map((member, i) => (
                <Reveal key={member.id} delay={(i % 3) * 0.08}>
                  <div className="glass glow-border h-full rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                    {member.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={member.photoUrl} alt={member.name} className="h-16 w-16 rounded-full object-cover" />
                    ) : (
                      <div className="h-16 w-16 rounded-full bg-brand-dark text-white flex items-center justify-center text-lg font-bold">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                    )}
                    <h3 className="mt-4 font-semibold">{member.name}</h3>
                    <p className="text-sm text-brand">{member.role}</p>
                    <p className="mt-2 text-sm text-foreground/70">{member.bio}</p>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block text-xs font-semibold text-accent hover:underline"
                      >
                        LinkedIn →
                      </a>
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
