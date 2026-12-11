/* eslint-disable @next/next/no-img-element */
import type { Card } from "@/data/products";

export default function ProductCard({ card }: { card: Card }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-panel">
      <img src={card.image} alt={card.title} loading="lazy" className="block aspect-[16/10] w-full bg-placeholder object-cover" />
      <div className="px-[22px] pt-5 pb-6">
        <h3 className="mb-1.5 text-[18px] font-semibold">{card.title}</h3>
        <p className="text-[15px] text-muted">{card.text}</p>
      </div>
    </div>
  );
}
