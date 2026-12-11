"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; num: string; title: string };

const themes = [
  { id: "light", label: "Цайвар" },
  { id: "dark", label: "Бараан" },
] as const;

export default function StyleguideShell({ toc, children }: { toc: TocItem[]; children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [active, setActive] = useState(toc[0]?.id);

  // Highlight the section currently at the top of the screen.
  useEffect(() => {
    const els = toc.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [toc]);

  return (
    <div data-theme={theme} className="min-h-screen bg-surface text-ink transition-colors duration-300 ease-[ease]">
      <div className="sticky top-nav z-50 border-b border-line bg-surface/88 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between px-6">
          <div className="leading-tight">
            <p className="text-[11px] font-medium tracking-[0.12em] text-muted">DESIGN SYSTEM</p>
            <p className="text-[14px] font-semibold">Styleguide</p>
          </div>
          <div className="flex rounded-full border border-line p-1" role="group" aria-label="Өнгөний горим">
            {themes.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={theme === t.id}
                onClick={() => setTheme(t.id)}
                className={`cursor-pointer rounded-full px-4 py-1 text-[13px] font-medium transition-colors duration-200 ease-[ease] ${
                  theme === t.id ? "bg-ink text-surface" : "text-muted hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1240px] grid-cols-[180px_minmax(0,1fr)] gap-12 px-6 max-[960px]:grid-cols-1">
        <nav aria-label="Агуулга" className="sticky top-[136px] self-start pt-14 max-[960px]:hidden">
          <ol className="space-y-1.5">
            {toc.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  className={`flex gap-3 text-[13px] no-underline transition-colors duration-200 ease-[ease] ${
                    active === t.id ? "font-semibold text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="w-5 font-mono text-[11px] leading-[1.9] text-muted">{t.num}</span>
                  {t.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="min-w-0 pb-24">{children}</div>
      </div>
    </div>
  );
}
