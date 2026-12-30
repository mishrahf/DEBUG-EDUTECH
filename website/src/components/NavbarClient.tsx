"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/course", label: "FDE Program" },
  { href: "/faculty", label: "Faculty" },
  { href: "/placements", label: "Placements" },
  { href: "/contact", label: "Contact" },
];

export default function NavbarClient({ logoUrl }: { logoUrl: string | null }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass sticky top-0 z-50 border-b border-border">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt="DEBUG EDUTECH" className="h-12 w-12 rounded object-contain sm:h-14 sm:w-14" />
          ) : (
            <span className="terminal-chip rounded bg-brand-dark px-2 py-1 text-sm text-white">{"</>"}</span>
          )}
          <span>
            DEBUG <span className="text-brand">EDUTECH</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/course"
            className="rounded-full bg-gradient-to-r from-brand to-violet px-4 py-2 text-sm font-semibold text-white shadow-[0_0_20px_-6px_var(--brand)] transition-transform duration-200 hover:scale-105"
          >
            Apply Now
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="flex flex-col gap-1.5 p-2 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-0.5 w-6 bg-foreground transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-foreground transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-foreground transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-foreground/80 hover:text-brand"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/course"
              onClick={() => setOpen(false)}
              className="rounded-full bg-gradient-to-r from-brand to-violet px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Apply Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
