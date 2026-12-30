import Link from "next/link";
import { getSiteSettings } from "@/lib/settings";

export default async function Footer() {
  const { logoUrl } = await getSiteSettings();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 text-lg font-bold">
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logoUrl} alt="DEBUG EDUTECH" className="h-8 w-8 rounded object-contain" />
            ) : (
              <span className="terminal-chip rounded bg-brand-dark px-2 py-1 text-sm text-white">{"</>"}</span>
            )}
            <span>
              DEBUG <span className="text-brand">EDUTECH</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-foreground/70">
            Hands-on training for AI Forward Deployed Engineers (FDE) — the engineers who sit with clients,
            solve real problems, and ship.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/60">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/course" className="hover:text-brand">FDE Program</Link></li>
            <li><Link href="/faculty" className="hover:text-brand">Faculty</Link></li>
            <li><Link href="/placements" className="hover:text-brand">Placements</Link></li>
            <li><Link href="/contact" className="hover:text-brand">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/60">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm text-foreground/70">
            <li>info@debugedutech.com</li>
            <li>+91 8923082117</li>
            <li>Mon–Sat, 9am–7pm IST</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border px-4 py-4 text-center text-xs text-foreground/50 sm:px-6">
        © 2022 DEBUG EDUTECH. All rights reserved.
      </div>
    </footer>
  );
}
