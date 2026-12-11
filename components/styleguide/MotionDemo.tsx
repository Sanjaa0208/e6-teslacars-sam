"use client";

import { useState } from "react";

/** Replays the page-enter animation (animate-fade) on demand. */
export default function FadeReplay() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-start gap-4">
      <div key={run} className="animate-fade rounded-xl border border-line bg-panel px-6 py-5 text-[15px]">
        Хуудас нээгдэхэд агуулга 8px доороос гарч ирнэ.
      </div>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="cursor-pointer rounded-md border border-line px-3 py-1.5 text-[13px] font-medium hover:bg-hover"
      >
        Дахин тоглуулах
      </button>
    </div>
  );
}
