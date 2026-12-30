"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { X, Download } from "lucide-react";

const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/u/0/d/e/1FAIpQLSeDOIMkXGIEKMj5l9BLZaP4rrUt1SS3HhBfMAjtZXicSVEMWw/formResponse";

const ENTRY_IDS = {
  name: "entry.1444327451",
  email: "entry.15267132",
  phone: "entry.1978303314",
  message: "entry.731152073",
};

const BROCHURE_URL = "/brochure/DEBUG-EDUTECH-AI-FDE-Brochure-2026-27.pdf";
const BROCHURE_FILENAME = "DEBUG-EDUTECH-AI-FDE-Brochure-2026-27.pdf";

type Status = "idle" | "submitting" | "success" | "error";

export default function BrochureModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [status, setStatus] = useState<Status>("idle");

  function update(field: keyof typeof form) {
    return (e: ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function triggerDownload() {
    const link = document.createElement("a");
    link.href = BROCHURE_URL;
    link.download = BROCHURE_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    const body = new URLSearchParams({
      [ENTRY_IDS.name]: form.name,
      [ENTRY_IDS.email]: form.email,
      [ENTRY_IDS.phone]: form.phone,
      [ENTRY_IDS.message]: "Brochure download request",
    });

    try {
      await fetch(GOOGLE_FORM_ACTION, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      setStatus("success");
      triggerDownload();
    } catch {
      setStatus("error");
    }
  }

  function handleClose() {
    setStatus("idle");
    setForm({ name: "", email: "", phone: "" });
    onClose();
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="glass glow-border relative w-full max-w-md rounded-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 text-foreground/50 transition-colors hover:text-foreground"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {status === "success" ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand/15 text-brand">
              <Download className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Your download has started</h3>
            <p className="mt-2 text-sm text-foreground/70">
              If it didn&apos;t start automatically,{" "}
              <a href={BROCHURE_URL} download={BROCHURE_FILENAME} className="font-semibold text-brand hover:underline">
                click here
              </a>
              .
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded-full bg-gradient-to-r from-brand to-violet px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_-8px_var(--brand)] transition-transform duration-200 hover:scale-105"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h3 className="text-lg font-semibold">Download the AI-FDE Brochure</h3>
            <p className="mt-1 text-sm text-foreground/70">
              Share a few details and your download will start right away.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium" htmlFor="brochure-name">
                  Full Name
                </label>
                <input
                  id="brochure-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={update("name")}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium" htmlFor="brochure-email">
                  Email
                </label>
                <input
                  id="brochure-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={update("email")}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium" htmlFor="brochure-phone">
                  Phone
                </label>
                <input
                  id="brochure-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={update("phone")}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                  placeholder="+91 00000 00000"
                />
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full rounded-full bg-gradient-to-r from-brand to-violet px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-8px_var(--brand)] transition-transform duration-200 hover:scale-105 disabled:opacity-60 disabled:hover:scale-100"
              >
                {status === "submitting" ? "Submitting..." : "Get the Brochure"}
              </button>
              {status === "error" && (
                <p className="text-xs text-red-400">Something went wrong — please try again.</p>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
