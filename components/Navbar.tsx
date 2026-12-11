"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type NavItem = { href: string; label: string };

export default function Navbar({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-100 flex h-nav items-center justify-between border-b border-line bg-surface/88 px-7 backdrop-blur-md">
      <Link href="/" className="text-[15px] font-bold tracking-[0.32em] no-underline" onClick={() => setOpen(false)}>
        T E S L A
      </Link>

      <div className="flex items-center gap-2">
        <Link
          href="/styleguide"
          onClick={() => setOpen(false)}
          aria-current={pathname === "/styleguide" ? "page" : undefined}
          className={`rounded-md border px-4 py-1.5 text-[14px] max-[820px]:px-3 font-medium no-underline transition-colors duration-200 ease-[ease] ${
            pathname === "/styleguide"
              ? "border-ink bg-ink text-surface"
              : "border-line text-ink hover:bg-hover"
          }`}
        >
          Styleguide
        </Link>
        <button
          type="button"
          aria-label="Цэс"
          onClick={() => setOpen((o) => !o)}
          className="hidden cursor-pointer rounded-md border border-line px-3 py-1.5 text-[14px] text-ink max-[820px]:block"
        >
          Цэс
        </button>
      </div>

      <nav
        className={`absolute left-1/2 -translate-x-1/2 max-[820px]:inset-x-0 max-[820px]:top-nav max-[820px]:translate-x-0 max-[820px]:border-b max-[820px]:border-line max-[820px]:bg-surface ${
          open ? "" : "max-[820px]:hidden"
        }`}
      >
        <ul className="flex list-none gap-1 max-[820px]:flex-col max-[820px]:p-3">
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-4 py-2 text-[14px] font-medium whitespace-nowrap no-underline transition-colors duration-200 ease-[ease] max-[820px]:py-3 ${
                    active ? "bg-ink text-surface" : "text-muted hover:bg-hover hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
