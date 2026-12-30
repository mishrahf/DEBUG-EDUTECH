"use client";

import { useState } from "react";

const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/u/0/d/e/1FAIpQLSeDOIMkXGIEKMj5l9BLZaP4rrUt1SS3HhBfMAjtZXicSVEMWw/formResponse";

const ENTRY_IDS = {
  name: "entry.1444327451",
  email: "entry.15267132",
  phone: "entry.1978303314",
  message: "entry.731152073",
};

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    const body = new URLSearchParams({
      [ENTRY_IDS.name]: form.name,
      [ENTRY_IDS.email]: form.email,
      [ENTRY_IDS.phone]: form.phone,
      [ENTRY_IDS.message]: form.message,
    });

    try {
      await fetch(GOOGLE_FORM_ACTION, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="mt-8 rounded-lg border border-brand/40 bg-brand/10 px-4 py-6 text-sm">
        Thanks! Your details have been submitted — our admissions team will reach out soon.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
      <div>
        <label className="block text-sm font-medium" htmlFor="name">Full Name</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={update("name")}
          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          placeholder="Your name"
        />
      </div>
      <div>
        <label className="block text-sm font-medium" htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={update("email")}
          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label className="block text-sm font-medium" htmlFor="phone">Phone</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={update("phone")}
          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          placeholder="+91 00000 00000"
        />
      </div>
      <div>
        <label className="block text-sm font-medium" htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={update("message")}
          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          placeholder="Tell us about your background and goals"
        />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-full bg-gradient-to-r from-brand to-violet px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-8px_var(--brand)] transition-transform duration-200 hover:scale-105 disabled:opacity-60 disabled:hover:scale-100"
      >
        {status === "submitting" ? "Submitting..." : "Submit"}
      </button>
      {status === "error" && (
        <p className="text-xs text-red-400">
          Something went wrong — please try again or email us directly.
        </p>
      )}
    </form>
  );
}
