"use client";

import { useEffect, useRef, useState } from "react";

/** Shows a type sample and the font settings the browser actually computed for it. */
export default function TypeSpec({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [spec, setSpec] = useState("");

  useEffect(() => {
    const measure = () => {
      const el = ref.current?.firstElementChild;
      if (!el) return;
      const s = getComputedStyle(el);
      const family = s.fontFamily.split(",")[0].replace(/["']/g, "");
      const tracking = s.letterSpacing === "normal" ? "0" : s.letterSpacing;
      setSpec(`${family} ${s.fontWeight} · ${s.fontSize}/${s.lineHeight} · ${tracking}`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div className="border-b border-line py-6">
      <div ref={ref}>{children}</div>
      <p className="mt-2 font-mono text-[12px] text-muted">
        {label} <span className="opacity-80">— {spec}</span>
      </p>
    </div>
  );
}
