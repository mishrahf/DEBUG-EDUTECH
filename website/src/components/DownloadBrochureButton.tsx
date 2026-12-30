"use client";

import { useState } from "react";
import BrochureModal from "@/components/BrochureModal";

export default function DownloadBrochureButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        Download Brochure
      </button>
      <BrochureModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
