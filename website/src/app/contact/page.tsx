import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/motion/Reveal";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <Reveal>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Apply / Contact Us</h1>
            <p className="mt-3 text-foreground/70">
              Interested in the Forward Deployed Engineer program? Reach out and our admissions team will get back to you.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
