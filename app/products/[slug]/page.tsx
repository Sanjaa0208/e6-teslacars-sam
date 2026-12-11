/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import { getProduct, products, type Card, type Section, type Stat } from "@/data/products";

// Only the slugs in data/products.ts exist; every page is prerendered at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return { title: product ? `${product.name} — Tesla Cars` : "Tesla Cars" };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  return (
    <section className="animate-fade">
      <div
        className="relative flex min-h-[calc(100vh-var(--spacing-nav))] flex-col items-center justify-between bg-cover bg-center px-6 pt-[72px] pb-14 text-center text-white after:absolute after:inset-0 after:bg-hero-fade after:content-[''] *:relative *:z-[1]"
        style={{ backgroundImage: `url('${product.heroImage}')` }}
      >
        <div>
          <h1 className="text-[clamp(36px,6vw,64px)] font-semibold tracking-[-0.01em]">{product.name}</h1>
          <p className="mt-1.5 text-[clamp(16px,2vw,20px)] text-[#e4e4e4]">{product.tagline}</p>
        </div>
        <div>
          <Stats stats={product.stats} className="mb-7 justify-center" />
          <div className="flex flex-wrap justify-center gap-3.5">
            <Button href={product.primary.href}>{product.primary.label}</Button>
            <Button href={product.secondary.href} variant="ghost">
              {product.secondary.label}
            </Button>
          </div>
        </div>
      </div>

      {product.sections.map((section) => (
        <ProductSection key={section.title} section={section} />
      ))}

      <p className="border-t border-line px-6 pt-7 pb-12 text-center text-[13px] text-muted">
        Эх сурвалж:{" "}
        <a href={product.sourceUrl} target="_blank" rel="noopener" className="text-ink underline">
          {product.sourceUrl.replace("https://www.", "")}
        </a>
      </p>
    </section>
  );
}

function Stats({ stats, className }: { stats: Stat[]; className: string }) {
  return (
    <div className={`flex flex-wrap gap-12 max-[820px]:gap-7 ${className}`}>
      {stats.map((s) => (
        <div key={s.label}>
          <strong className="block text-[30px] font-semibold">{s.value}</strong>
          <span className="text-[13px] text-[#d0d0d0]">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

function ProductSection({ section }: { section: Section }) {
  return (
    <div className="mx-auto max-w-[1180px] px-6 py-[88px]">
      <h2 className="mb-2.5 text-[clamp(28px,4vw,40px)] font-semibold">{section.title}</h2>
      {section.lead && <p className="mb-10 max-w-[760px] text-[17px] text-muted">{section.lead}</p>}
      {section.stats && <Stats stats={section.stats} className="mt-6 mb-8 justify-start" />}

      {section.cards && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
          {section.cards.map((card) => (
            <ProductCard key={card.title} card={card} />
          ))}
        </div>
      )}

      {section.wide && (
        <div className="relative mt-14 overflow-hidden rounded-[14px]">
          <img src={section.wide.image} alt={section.wide.title} loading="lazy" className="block max-h-[560px] w-full object-cover" />
          <div className="bg-fade-up absolute inset-x-0 bottom-0 p-8 text-white">
            <h3 className="text-[26px] font-bold">{section.wide.title}</h3>
            <p className="max-w-[720px] text-[#ddd]">{section.wide.text}</p>
          </div>
        </div>
      )}

      {section.specs && (
        <table className="mt-2 w-full border-collapse">
          <tbody>
            {section.specs.map(([label, value]) => (
              <tr key={label}>
                <td className="w-[45%] border-b border-line px-1 py-3.5 text-[15px] text-muted">{label}</td>
                <td className="border-b border-line px-1 py-3.5 text-[15px]">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {section.note && <p className="mt-10 mb-10 max-w-[760px] text-[17px] text-muted">{section.note}</p>}
    </div>
  );
}

function ProductCard({ card }: { card: Card }) {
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
