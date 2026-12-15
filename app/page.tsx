import HomeTile from "@/components/HomeTile";
import { homeCards } from "@/lib/home-cards/repository";

export default async function Home() {
  const cards = (await homeCards().list()).filter((c) => c.isVisible);

  return (
    <section className="animate-fade">
      <div className="flex min-h-[52vh] flex-col items-center justify-center px-6 pt-16 pb-6 text-center">
        <h1 className="text-[clamp(36px,6vw,60px)] font-semibold">Tesla машинууд</h1>
        <p className="mt-2 text-[18px] text-muted">Дээрх цэснээс машин сонгож танилцуулгыг үзнэ үү.</p>
      </div>

      <div className="mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[18px] px-6 pt-6 pb-20">
        {cards.map((c) => (
          <HomeTile key={c.id} title={c.title} subtitle={c.subtitle} imageUrl={c.imageUrl} href={`/products/${c.slug}`} />
        ))}
      </div>
    </section>
  );
}
