/* eslint-disable @next/next/no-img-element */
import type { Wide } from "@/data/products";

export default function WideBanner({ wide, className = "mt-14" }: { wide: Wide; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[14px] ${className}`}>
      <img src={wide.image} alt={wide.title} loading="lazy" className="block max-h-[560px] w-full object-cover" />
      <div className="bg-fade-up absolute inset-x-0 bottom-0 p-8 text-on-photo">
        <h3 className="text-[26px] font-bold">{wide.title}</h3>
        <p className="max-w-[720px] text-on-photo-soft">{wide.text}</p>
      </div>
    </div>
  );
}
