/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import DeleteButton from "@/components/admin/DeleteButton";
import { products } from "@/data/products";
import { requireAdmin } from "@/lib/admin-auth";
import { homeCards } from "@/lib/home-cards/repository";
import { deleteCard, logout, moveCard, setCardVisible } from "./actions";

const productName = new Map(products.map((p) => [p.slug, p.name]));

const smallBtn =
  "cursor-pointer rounded-md border border-line px-3 py-1.5 text-[13px] font-medium no-underline hover:bg-hover disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";

export default async function AdminPage() {
  await requireAdmin();
  const repo = homeCards();
  const cards = await repo.list();
  const readOnly = repo.readOnlyReason;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-medium tracking-[0.12em] text-muted">АДМИН</p>
          <h1 className="text-[28px] font-semibold">Нүүрний машины картууд</h1>
          <p className="text-[14px] text-muted">
            {cards.length} карт · {cards.filter((c) => c.isVisible).length} нь нүүр хуудсанд харагдаж байна.{" "}
            <Link href="/" className="underline">
              Нүүр хуудас харах
            </Link>
          </p>
        </div>
        <div className="flex gap-2">
          {readOnly ? (
            <span className="rounded-md bg-brand-blue px-4 py-2 text-[14px] font-semibold text-white opacity-40">+ Шинэ карт</span>
          ) : (
            <Link href="/admin/new" className="rounded-md bg-brand-blue px-4 py-2 text-[14px] font-semibold text-white no-underline">
              + Шинэ карт
            </Link>
          )}
          <form action={logout}>
            <button type="submit" className={smallBtn + " py-2 text-[14px]"}>
              Гарах
            </button>
          </form>
        </div>
      </div>

      {readOnly && (
        <p className="mt-6 rounded-xl border border-brand-red/40 bg-brand-red/5 p-4 text-[14px]">{readOnly}</p>
      )}

      {cards.length === 0 ? (
        <p className="mt-10 rounded-xl border border-dashed border-line p-10 text-center text-muted">
          Карт алга. «Шинэ карт» дээр дарж эхнийхээ картыг нэмнэ үү.
        </p>
      ) : (
        <ol className="mt-8 divide-y divide-line rounded-xl border border-line">
          {cards.map((c, i) => (
            <li key={c.id} className="grid grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-4 p-4 max-[700px]:grid-cols-[72px_minmax(0,1fr)]">
              <img src={c.imageUrl} alt="" className={`aspect-[3/4] w-[72px] rounded-md bg-placeholder object-cover ${c.isVisible ? "" : "opacity-40"}`} />

              <div className="min-w-0">
                <p className="flex items-center gap-2 text-[16px] font-semibold">
                  <span className="font-mono text-[12px] font-normal text-muted">{i + 1}</span>
                  {c.title}
                  {!c.isVisible && (
                    <span className="rounded-full bg-panel px-2 py-0.5 text-[11px] font-medium text-muted">Нуусан</span>
                  )}
                </p>
                <p className="truncate text-[14px] text-muted">{c.subtitle || "—"}</p>
                <p className="font-mono text-[12px] text-muted">
                  → /products/{c.slug} ({productName.get(c.slug) ?? "?"})
                </p>
              </div>

              <div className="flex flex-wrap justify-end gap-1.5 max-[700px]:col-span-2 max-[700px]:justify-start">
                <form action={moveCard.bind(null, c.id, -1)}>
                  <button type="submit" aria-label="Дээш" title="Дээш" disabled={!!readOnly || i === 0} className={smallBtn}>
                    ↑
                  </button>
                </form>
                <form action={moveCard.bind(null, c.id, 1)}>
                  <button type="submit" aria-label="Доош" title="Доош" disabled={!!readOnly || i === cards.length - 1} className={smallBtn}>
                    ↓
                  </button>
                </form>
                <form action={setCardVisible.bind(null, c.id, !c.isVisible)}>
                  <button type="submit" disabled={!!readOnly} className={smallBtn}>
                    {c.isVisible ? "Нуух" : "Харуулах"}
                  </button>
                </form>
                {readOnly ? (
                  <span className={smallBtn + " opacity-40"}>Засах</span>
                ) : (
                  <Link href={`/admin/${c.id}`} className={smallBtn}>
                    Засах
                  </Link>
                )}
                <DeleteButton action={deleteCard.bind(null, c.id)} title={c.title} disabled={!!readOnly} className={smallBtn} />
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
