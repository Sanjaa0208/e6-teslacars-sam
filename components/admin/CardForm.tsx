"use client";

import { useActionState, useState } from "react";
import HomeTile from "@/components/HomeTile";
import { SUBTITLE_MAX, TITLE_MAX, type CardFormState, type HomeCardInput } from "@/lib/home-cards/types";

type Props = {
  action: (prev: CardFormState, fd: FormData) => Promise<CardFormState>;
  products: { slug: string; name: string }[];
  initial: HomeCardInput;
  submitLabel: string;
};

const input =
  "w-full rounded-md border border-line bg-surface px-3 py-2 text-[15px] outline-offset-1 focus-visible:outline-2 focus-visible:outline-brand-blue";

export default function CardForm({ action, products, initial, submitLabel }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  // Controlled fields: they drive the live preview and keep their values if the server returns errors.
  const [card, setCard] = useState(initial);
  const set = <K extends keyof HomeCardInput>(key: K, value: HomeCardInput[K]) => setCard((c) => ({ ...c, [key]: value }));
  const errors = state.errors ?? {};

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_260px] items-start gap-10 max-[760px]:grid-cols-1">
      <form action={formAction} className="space-y-5">
        <Field label="Гарчиг" error={errors.title} hint={`${card.title.length}/${TITLE_MAX}`}>
          <input name="title" value={card.title} onChange={(e) => set("title", e.target.value)} maxLength={TITLE_MAX} required className={input} />
        </Field>

        <Field label="Дэд гарчиг" error={errors.subtitle} hint={`${card.subtitle.length}/${SUBTITLE_MAX}`}>
          <input name="subtitle" value={card.subtitle} onChange={(e) => set("subtitle", e.target.value)} maxLength={SUBTITLE_MAX} className={input} />
        </Field>

        <Field label="Холбох хуудас" error={errors.slug}>
          <select name="slug" value={card.slug} onChange={(e) => set("slug", e.target.value)} required className={input}>
            <option value="" disabled>
              Сонгоно уу…
            </option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name} — /products/{p.slug}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Зургийн холбоос (https://…)" error={errors.imageUrl}>
          <input
            name="imageUrl"
            type="url"
            value={card.imageUrl}
            onChange={(e) => set("imageUrl", e.target.value)}
            required
            placeholder="https://digitalassets.tesla.com/…"
            className={input}
          />
        </Field>

        <label className="flex items-center gap-2 text-[15px]">
          <input name="isVisible" type="checkbox" checked={card.isVisible} onChange={(e) => set("isVisible", e.target.checked)} className="size-4" />
          Нүүр хуудсанд харуулах
        </label>

        {errors.form && <p className="rounded-md bg-brand-red/5 p-3 text-[14px] text-brand-red">{errors.form}</p>}

        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-md bg-brand-blue px-6 py-2.5 text-[14px] font-semibold text-white disabled:opacity-60"
        >
          {pending ? "Хадгалж байна…" : submitLabel}
        </button>
      </form>

      <div className="sticky top-[88px]">
        <p className="mb-2 text-[13px] font-medium text-muted">Урьдчилан харах</p>
        <div className={card.isVisible ? "" : "opacity-40"}>
          <HomeTile title={card.title || "Гарчиг"} subtitle={card.subtitle} imageUrl={card.imageUrl} />
        </div>
        {!card.isVisible && <p className="mt-2 text-[12px] text-muted">Нуусан: нүүр хуудсанд харагдахгүй.</p>}
      </div>
    </div>
  );
}

function Field({ label, error, hint, children }: { label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex justify-between text-[14px] font-medium">
        {label}
        {hint && <span className="font-mono text-[12px] font-normal text-muted">{hint}</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-[13px] text-brand-red">{error}</span>}
    </label>
  );
}
