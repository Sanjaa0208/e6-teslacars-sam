import Link from "next/link";
import { products } from "@/data/products";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-panel">
      <div className="mx-auto grid max-w-[1180px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-10 px-6 pt-14 pb-10">
        <div>
          <Link href="/" className="text-[15px] font-bold tracking-[0.32em] no-underline">
            T E S L A
          </Link>
          <p className="mt-3 max-w-[320px] text-[14px] text-muted">
            Tesla-гийн таван загварын танилцуулгыг нэг дор цуглуулсан сургалтын төсөл.
          </p>
          <Link href="/styleguide" className="mt-3 inline-block text-[14px] text-muted underline hover:text-ink">
            Styleguide
          </Link>
        </div>

        <div>
          <h3 className="mb-3 text-[14px] font-semibold">Машинууд</h3>
          <ul className="space-y-1.5">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="text-[14px] text-muted no-underline hover:text-ink">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-[14px] font-semibold">Эх сурвалж</h3>
          <ul className="space-y-1.5">
            {products.map((p) => (
              <li key={p.slug}>
                <a href={p.sourceUrl} target="_blank" rel="noopener" className="text-[14px] text-muted no-underline hover:text-ink">
                  {p.sourceUrl.replace("https://www.", "")}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="border-t border-line px-6 py-6 text-center text-[12px] text-muted">
        Сургалтын төсөл. Текст, зургууд нь tesla.com-оос Firecrawl ашиглан авч монгол хэл рүү орчуулсан бөгөөд Tesla, Inc.-ийн өмч.
      </p>
    </footer>
  );
}
