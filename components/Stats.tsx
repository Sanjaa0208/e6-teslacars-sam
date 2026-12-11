import type { Stat } from "@/data/products";

export default function Stats({ stats, className = "" }: { stats: Stat[]; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-12 max-[820px]:gap-7 ${className}`}>
      {stats.map((s) => (
        <div key={s.label}>
          <strong className="block text-[30px] font-semibold">{s.value}</strong>
          <span className="text-[13px] text-on-photo-muted">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
