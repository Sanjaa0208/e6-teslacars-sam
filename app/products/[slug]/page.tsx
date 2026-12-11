import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductHero from "@/components/ProductHero";
import SpecTable from "@/components/SpecTable";
import Stats from "@/components/Stats";
import WideBanner from "@/components/WideBanner";
import { getProduct, products, type Section } from "@/data/products";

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
      <ProductHero product={product} />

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

      {section.wide && <WideBanner wide={section.wide} />}
      {section.specs && <SpecTable specs={section.specs} />}
      {section.note && <p className="mt-10 mb-10 max-w-[760px] text-[17px] text-muted">{section.note}</p>}
    </div>
  );
}
