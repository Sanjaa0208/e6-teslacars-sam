import Link from "next/link";
import { products } from "@/data/products";

export default function Home() {
  return (
    <section className="animate-fade">
      <div className="flex min-h-[52vh] flex-col items-center justify-center px-6 pt-16 pb-6 text-center">
        <h1 className="text-[clamp(36px,6vw,60px)] font-semibold">Tesla машинууд</h1>
        <p className="mt-2 text-[18px] text-muted">Дээрх цэснээс машин сонгож танилцуулгыг үзнэ үү.</p>
      </div>

      <div className="mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[18px] px-6 pt-6 pb-20">
        {products.map((p) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl border border-line text-on-photo no-underline"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.tileImage}
              alt={p.name}
              className="h-full w-full object-cover transition-transform duration-500 ease-[ease] group-hover:scale-105"
            />
            <div className="bg-fade-up-strong absolute inset-x-0 bottom-0 px-[18px] py-[22px]">
              <strong className="block text-[22px] font-bold">{p.name}</strong>
              <span className="text-[13px] text-on-photo-muted">{p.tileSubtitle}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
