import Link from "next/link";
import { notFound } from "next/navigation";
import CardForm from "@/components/admin/CardForm";
import { products } from "@/data/products";
import { requireAdmin } from "@/lib/admin-auth";
import { homeCards } from "@/lib/home-cards/repository";
import { saveCard } from "../actions";

export default async function EditCardPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const card = await homeCards().get((await params).id);
  if (!card) notFound();

  return (
    <>
      <Link href="/admin" className="text-[14px] text-muted underline">
        ← Картууд руу буцах
      </Link>
      <h1 className="mt-2 mb-8 text-[28px] font-semibold">Карт засах: {card.title}</h1>
      <CardForm
        action={saveCard.bind(null, card.id)}
        products={products.map((p) => ({ slug: p.slug, name: p.name }))}
        initial={{ title: card.title, subtitle: card.subtitle, slug: card.slug, imageUrl: card.imageUrl, isVisible: card.isVisible }}
        submitLabel="Хадгалах"
      />
    </>
  );
}
