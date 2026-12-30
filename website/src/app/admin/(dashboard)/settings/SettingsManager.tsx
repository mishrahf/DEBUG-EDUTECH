"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function SettingsManager({ initialLogoUrl }: { initialLogoUrl: string | null }) {
  const router = useRouter();
  const [logoUrl, setLogoUrl] = useState(initialLogoUrl);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleLogoSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    setSaved(false);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Logo upload failed");
        return;
      }
      setLogoUrl(data.url);
    } finally {
      setUploading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ logoUrl }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to save");
        return;
      }
      setSaved(true);
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  function handleRemove() {
    setLogoUrl(null);
    setSaved(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <div className="max-w-md">
      <h1 className="text-xl font-bold">Settings</h1>
      <p className="mt-1 text-sm text-foreground/60">
        Replace the DEBUG EDUTECH logo shown in the site header and footer.
      </p>

      <div className="mt-6 rounded-xl border border-border bg-surface p-5">
        <h2 className="font-semibold">Site Logo</h2>
        <div className="mt-4 flex items-center gap-4">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt="Logo preview" className="h-16 w-16 rounded-lg object-contain bg-background p-1" />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-border text-xs text-foreground/40">
              default
            </div>
          )}
          <div className="flex-1">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleLogoSelect}
              className="block w-full text-xs text-foreground/70"
            />
            {uploading && <p className="mt-1 text-xs text-foreground/50">Uploading...</p>}
            {logoUrl && (
              <button type="button" onClick={handleRemove} className="mt-1 text-xs text-red-600 hover:underline">
                Remove logo (use default)
              </button>
            )}
          </div>
        </div>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        {saved && <p className="mt-3 text-sm text-brand">Saved.</p>}

        <button
          onClick={handleSave}
          disabled={saving || uploading}
          className="mt-4 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save logo"}
        </button>
      </div>
    </div>
  );
}
