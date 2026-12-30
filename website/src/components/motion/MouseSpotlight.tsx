"use client";

import { useEffect, useRef } from "react";

export default function MouseSpotlight({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    let raf = 0;
    function handleMove(e: MouseEvent) {
      const parent = el!.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el!.style.setProperty("--mx", `${x}px`);
        el!.style.setProperty("--my", `${y}px`);
        el!.style.opacity = "1";
      });
    }

    function handleLeave() {
      el!.style.opacity = "0";
    }

    const parent = el.parentElement;
    parent?.addEventListener("mousemove", handleMove);
    parent?.addEventListener("mouseleave", handleLeave);
    return () => {
      parent?.removeEventListener("mousemove", handleMove);
      parent?.removeEventListener("mouseleave", handleLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ${className ?? ""}`}
      style={{
        background:
          "radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(124,92,255,0.14), transparent 70%)",
      }}
    />
  );
}
