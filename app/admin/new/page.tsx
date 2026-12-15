import Link from "next/link";
import CardForm from "@/components/admin/CardForm";
import { products } from "@/data/products";
import { requireAdmin } from "@/lib/admin-auth";
import { saveCard } from "../actions";

export default async function NewCardPage() {
  await requireAdmin();
  return (
    <>
      <Link href="/admin" className="text-[14px] text-muted underline">
        ← Картууд руу буцах
      </Link>
      <h1 className="mt-2 mb-8 text-[28px] font-semibold">Шинэ карт</h1>
      <CardForm
        action={saveCard.bind(null, null)}
        products={products.map((p) => ({ slug: p.slug, name: p.name }))}
        initial={{ title: "", subtitle: "", slug: "", imageUrl: "", isVisible: true }}
        submitLabel="Нэмэх"
      />
    </>
  );
}
