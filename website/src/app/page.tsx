import Link from "next/link";
import { Code2, Workflow, Plug, MessagesSquare, GraduationCap, TrendingUp, CheckCircle2, Phone, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/motion/Reveal";
import Counter from "@/components/motion/Counter";
import TechMarquee from "@/components/motion/TechMarquee";
import SplitText from "@/components/motion/SplitText";
import RotatingWords from "@/components/motion/RotatingWords";
import NeuralBackground from "@/components/motion/NeuralBackground";
import MouseSpotlight from "@/components/motion/MouseSpotlight";
import DownloadBrochureButton from "@/components/DownloadBrochureButton";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const ROTATING_SKILLS = [
  "Artificial Intelligence",
  "Generative AI",
  "Cloud Computing",
  "DevOps Engineering",
  "Site Reliability Engineering",
  "Data Engineering",
  "Production Support Engineering",
];

const STATS = [
  { label: "Hiring partners", value: "25+" },
  { label: "Avg. starting package", value: "₹10 LPA" },
  { label: "Program duration", value: "18 months" },
  { label: "Live mentor hours / week", value: "16+" },
];

const CERT_BENEFITS = [
  "Add it to your LinkedIn profile, resume, or CV",
  "Verified, shareable certificate with a unique ID",
  "Stand out to recruiters with proof of hands-on work",
  "Recognized by our 20+ hiring partners",
];

const CURRICULUM_TRACKS = [
  {
    title: "Core Engineering Foundations",
    description: "Data structures, system design basics, Git workflows, and writing production-grade code.",
    icon: Code2,
  },
  {
    title: "Client-Facing Systems",
    description: "Building and customizing software at client sites — integrations, configuration, and rapid debugging under real constraints.",
    icon: Workflow,
  },
  {
    title: "APIs & Platform Tooling",
    description: "Designing and consuming APIs, internal tooling, scripting, and automating repetitive client workflows.",
    icon: Plug,
  },
  {
    title: "Communication & Delivery",
    description: "Scoping ambiguous problems, running client demos, writing technical docs, and managing delivery timelines.",
    icon: MessagesSquare,
  },
];

export default async function Home() {
  const [facultyCount, placementCount] = await Promise.all([
    prisma.faculty.count(),
    prisma.placement.count(),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface to-background">
          <NeuralBackground className="z-0 opacity-70" />
          <MouseSpotlight className="z-0" />
          <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <Reveal>
              <span className="terminal-chip inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-foreground/70">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" />
                DEBUG_EDUTECH::FDE_PROGRAM
              </span>
            </Reveal>

            <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              <SplitText text="Become an" />{" "}
              <SplitText
                text="AI Forward Deployed Engineer"
                delay={0.2}
                wordClassName="bg-gradient-to-r from-brand via-accent to-violet bg-[length:200%_auto] bg-clip-text text-transparent animate-[gradient-x_3s_linear_infinite]"
              />
              .
            </h1>

            <Reveal delay={0.5}>
              <p className="mt-4 max-w-xl text-lg text-foreground/70">
                DEBUG EDUTECH runs one program, done right: a hands-on path into AI Forward Deployed Engineering (FDE) —
                the engineers who embed with clients, debug real systems, and ship working software under pressure.
              </p>
              <p className="mt-3 max-w-xl text-sm text-foreground/50">
                Built on future-ready skills across{" "}
                <RotatingWords words={ROTATING_SKILLS} className="font-semibold text-accent text-glow" />
              </p>
            </Reveal>

            <Reveal delay={0.6}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/course"
                  className="rounded-full bg-gradient-to-r from-brand to-violet px-6 py-3 text-center text-sm font-semibold text-white shadow-[0_0_30px_-8px_var(--brand)] transition-transform duration-200 hover:scale-105"
                >
                  Explore the FDE Program
                </Link>
                <DownloadBrochureButton className="glass glow-border rounded-full px-6 py-3 text-center text-sm font-semibold transition-transform duration-200 hover:scale-105" />
              </div>
            </Reveal>
          </div>
        </section>

        <TechMarquee />

        <section className="border-b border-border bg-background">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand sm:text-3xl">{stat.value}</div>
                  <div className="mt-1 text-xs text-foreground/60 sm:text-sm">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-bold sm:text-3xl">What you&apos;ll actually learn</h2>
            <p className="mt-2 max-w-2xl text-foreground/70">
              One course, no distractions. Every module maps directly to what Forward Deployed Engineers do on the job.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {CURRICULUM_TRACKS.map((track, i) => (
              <Reveal key={track.title} delay={i * 0.1}>
                <div className="glass glow-border h-full rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                  <track.icon className="h-6 w-6 text-brand" strokeWidth={1.75} />
                  <h3 className="mt-3 font-semibold">{track.title}</h3>
                  <p className="mt-2 text-sm text-foreground/70">{track.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="border-t border-border bg-surface">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
            <Reveal>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Get Certified,{" "}
                <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">
                  Get Recognized
                </span>
              </h2>
              <ul className="mt-6 space-y-4">
                {CERT_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                      <CheckCircle2 className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                    <span className="text-foreground/80">{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-violet px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-8px_var(--brand)] transition-transform duration-200 hover:scale-105"
              >
                <Phone className="h-4 w-4" />
                Get a Priority Callback
              </Link>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="glass glow-border relative overflow-hidden rounded-2xl p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="terminal-chip text-sm font-bold tracking-wide">
                    DEBUG <span className="text-brand">EDUTECH</span>
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand to-violet text-white shadow-[0_0_20px_-4px_var(--brand)]">
                    <Award className="h-6 w-6" />
                  </span>
                </div>

                <p className="mt-6 text-xs uppercase tracking-[0.2em] text-foreground/50">Certificate of Completion</p>
                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">Student Name</h3>
                <p className="mt-3 text-sm text-foreground/70">
                  has successfully completed the{" "}
                  <span className="font-semibold text-foreground">AI Forward Deployed Engineer (FDE) Program</span>,
                  demonstrating hands-on proficiency in client-facing software engineering.
                </p>

                <div className="mt-8 flex items-center justify-between gap-6 border-t border-border pt-6">
                  <div>
                    <p className="font-serif text-lg italic text-foreground/90">Program Director</p>
                    <p className="mt-1 text-xs text-foreground/50">Program Director, DEBUG EDUTECH</p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-lg italic text-foreground/90">Head of Placements</p>
                    <p className="mt-1 text-xs text-foreground/50">Head of Placements, DEBUG EDUTECH</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-surface">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2">
            <Reveal>
              <div className="glass glow-border h-full rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                <GraduationCap className="h-6 w-6 text-brand" strokeWidth={1.75} />
                <h3 className="mt-3 font-semibold">Learn from engineers, not just teachers</h3>
                <p className="mt-2 text-sm text-foreground/70">
                  <span className="text-brand font-semibold"><Counter value={facultyCount} /></span> mentors currently teaching in the program, with backgrounds in client-facing engineering roles.
                </p>
                <Link href="/faculty" className="mt-4 inline-block text-sm font-semibold text-brand hover:underline">
                  Meet the faculty →
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass glow-border h-full rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                <TrendingUp className="h-6 w-6 text-accent" strokeWidth={1.75} />
                <h3 className="mt-3 font-semibold">Outcomes we track publicly</h3>
                <p className="mt-2 text-sm text-foreground/70">
                  <span className="text-accent font-semibold"><Counter value={placementCount} /></span> placement records published so far, including company, role, and package.
                </p>
                <Link href="/placements" className="mt-4 inline-block text-sm font-semibold text-brand hover:underline">
                  View placements →
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-bold sm:text-3xl">Ready to start debugging real problems?</h2>
            <p className="mx-auto mt-2 max-w-xl text-foreground/70">
              Applications for the next FDE cohort are open. Limited seats to keep mentor-to-student ratio high.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full bg-gradient-to-r from-brand to-violet px-8 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-8px_var(--brand)] transition-transform duration-200 hover:scale-105"
            >
              Apply Now
            </Link>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
