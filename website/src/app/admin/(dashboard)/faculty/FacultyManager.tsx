"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Faculty = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string | null;
  linkedin: string | null;
  order: number;
};

const EMPTY_FORM = { name: "", role: "", bio: "", photoUrl: "", linkedin: "", order: 0 };

export default function FacultyManager({ initialFaculty }: { initialFaculty: Faculty[] }) {
  const router = useRouter();
  const [faculty, setFaculty] = useState(initialFaculty);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function startEdit(member: Faculty) {
    setEditingId(member.id);
    setForm({
      name: member.name,
      role: member.role,
      bio: member.bio,
      photoUrl: member.photoUrl || "",
      linkedin: member.linkedin || "",
      order: member.order,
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
      const url = editingId ? `/api/admin/faculty/${editingId}` : "/api/admin/faculty";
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
      const refreshed = await fetch("/api/admin/faculty").then((r) => r.json());
      setFaculty(refreshed);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this faculty member?")) return;
    await fetch(`/api/admin/faculty/${id}`, { method: "DELETE" });
    setFaculty((prev) => prev.filter((f) => f.id !== id));
    router.refresh();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div>
        <h1 className="text-xl font-bold">Faculty</h1>
        <div className="mt-4 space-y-3">
          {faculty.map((member) => (
            <div key={member.id} className="flex items-start justify-between rounded-xl border border-border bg-surface p-4">
              <div className="flex gap-3">
                {member.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={member.photoUrl} alt={member.name} className="h-12 w-12 shrink-0 rounded-full object-cover" />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-dark text-sm font-bold text-white">
                    {member.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                )}
                <div>
                  <div className="font-semibold">{member.name}</div>
                  <div className="text-sm text-brand">{member.role}</div>
                  <p className="mt-1 max-w-md text-sm text-foreground/60">{member.bio}</p>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => startEdit(member)} className="rounded border border-border px-2 py-1 text-xs hover:bg-background">
                  Edit
                </button>
                <button onClick={() => handleDelete(member.id)} className="rounded border border-border px-2 py-1 text-xs text-red-600 hover:bg-background">
                  Delete
                </button>
              </div>
            </div>
          ))}
          {faculty.length === 0 && <p className="text-sm text-foreground/50">No faculty yet. Add one using the form.</p>}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="h-fit rounded-xl border border-border bg-surface p-5">
        <h2 className="font-semibold">{editingId ? "Edit faculty" : "Add faculty"}</h2>
        <div className="mt-4 space-y-3">
          <Field label="Name">
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
          </Field>
          <Field label="Role / Title">
            <input required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="input" />
          </Field>
          <Field label="Bio">
            <textarea required rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="input" />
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
          <Field label="LinkedIn URL (optional)">
            <input value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} className="input" />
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
          <button type="submit" disabled={saving || uploading} className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60">
            {saving ? "Saving..." : editingId ? "Save changes" : "Add faculty"}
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
