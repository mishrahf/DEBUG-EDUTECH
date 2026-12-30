"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Placement = {
  id: string;
  studentName: string;
  company: string;
  role: string;
  packageLpa: number;
  batchYear: number;
  photoUrl: string | null;
  testimonial: string | null;
  order: number;
};

const EMPTY_FORM = {
  studentName: "",
  company: "",
  role: "",
  packageLpa: 0,
  batchYear: new Date().getFullYear(),
  photoUrl: "",
  testimonial: "",
  order: 0,
};

export default function PlacementsManager({ initialPlacements }: { initialPlacements: Placement[] }) {
  const router = useRouter();
  const [placements, setPlacements] = useState(initialPlacements);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function startEdit(p: Placement) {
    setEditingId(p.id);
    setForm({
      studentName: p.studentName,
      company: p.company,
      role: p.role,
      packageLpa: p.packageLpa,
      batchYear: p.batchYear,
      photoUrl: p.photoUrl || "",
      testimonial: p.testimonial || "",
      order: p.order,
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handlePhotoSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Photo upload failed");
        return;
      }
      setForm((prev) => ({ ...prev, photoUrl: data.url }));
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const url = editingId ? `/api/admin/placements/${editingId}` : "/api/admin/placements";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to save");
        return;
      }
      resetForm();
      router.refresh();
      const refreshed = await fetch("/api/admin/placements").then((r) => r.json());
      setPlacements(refreshed);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this placement record?")) return;
    await fetch(`/api/admin/placements/${id}`, { method: "DELETE" });
    setPlacements((prev) => prev.filter((p) => p.id !== id));
    router.refresh();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div>
        <h1 className="text-xl font-bold">Placements</h1>
        <div className="mt-4 space-y-3">
          {placements.map((p) => (
            <div key={p.id} className="flex items-start justify-between rounded-xl border border-border bg-surface p-4">
              <div className="flex gap-3">
                {p.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photoUrl} alt={p.studentName} className="h-12 w-12 shrink-0 rounded-full object-cover" />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-dark text-sm font-bold text-white">
                    {p.studentName.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                )}
                <div>
                  <div className="font-semibold">{p.studentName}</div>
                  <div className="text-sm text-brand">{p.role} @ {p.company}</div>
                  <div className="text-sm text-foreground/60">₹{p.packageLpa} LPA · Batch {p.batchYear}</div>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => startEdit(p)} className="rounded border border-border px-2 py-1 text-xs hover:bg-background">
                  Edit
                </button>
                <button onClick={() => handleDelete(p.id)} className="rounded border border-border px-2 py-1 text-xs text-red-600 hover:bg-background">
                  Delete
                </button>
              </div>
            </div>
          ))}
          {placements.length === 0 && <p className="text-sm text-foreground/50">No placements yet. Add one using the form.</p>}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="h-fit rounded-xl border border-border bg-surface p-5">
        <h2 className="font-semibold">{editingId ? "Edit placement" : "Add placement"}</h2>
        <div className="mt-4 space-y-3">
          <Field label="Student Name">
            <input required value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} className="input" />
          </Field>
          <Field label="Company">
            <input required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="input" />
          </Field>
          <Field label="Role">
            <input required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="input" />
          </Field>
          <Field label="Package (LPA)">
            <input
              required
              type="number"
              step="0.1"
              value={form.packageLpa}
              onChange={(e) => setForm({ ...form, packageLpa: Number(e.target.value) })}
              className="input"
            />
          </Field>
          <Field label="Batch Year">
            <input
              required
              type="number"
              value={form.batchYear}
              onChange={(e) => setForm({ ...form, batchYear: Number(e.target.value) })}
              className="input"
            />
          </Field>
          <Field label="Photo">
            <div className="flex items-center gap-3">
              {form.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={form.photoUrl} alt="Preview" className="h-12 w-12 rounded-full object-cover" />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-border text-xs text-foreground/40">
                  none
                </div>
              )}
              <div className="flex-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handlePhotoSelect}
                  className="block w-full text-xs text-foreground/70"
                />
                {uploading && <p className="mt-1 text-xs text-foreground/50">Uploading...</p>}
                {form.photoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, photoUrl: "" }));
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    className="mt-1 text-xs text-red-600 hover:underline"
                  >
                    Remove photo
                  </button>
                )}
              </div>
            </div>
          </Field>
          <Field label="Testimonial (optional)">
            <textarea rows={3} value={form.testimonial} onChange={(e) => setForm({ ...form, testimonial: e.target.value })} className="input" />
          </Field>
          <Field label="Display order">
            <input
              type="number"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
              className="input"
            />
          </Field>
        </div>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <div className="mt-4 flex gap-2">
          <button type="submit" disabled={saving} className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60">
            {saving ? "Saving..." : editingId ? "Save changes" : "Add placement"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="rounded-full border border-border px-4 py-2 text-sm">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <div className="mt-1">{children}</div>
    </label>
  );
}
