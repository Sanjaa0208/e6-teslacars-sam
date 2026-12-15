import { products } from "@/data/products";
import { SUBTITLE_MAX, TITLE_MAX, type CardFormErrors, type HomeCardInput } from "./types";

const slugs = new Set(products.map((p) => p.slug));

/** Reads and checks the admin form. Runs on the server: never trust the browser's checks alone. */
export function parseHomeCard(fd: FormData): { data: HomeCardInput; errors?: undefined } | { data?: undefined; errors: CardFormErrors } {
  const title = String(fd.get("title") ?? "").trim();
  const subtitle = String(fd.get("subtitle") ?? "").trim();
  const slug = String(fd.get("slug") ?? "");
  const imageUrl = String(fd.get("imageUrl") ?? "").trim();
  const isVisible = fd.get("isVisible") === "on";

  const errors: CardFormErrors = {};
  if (!title) errors.title = "Гарчиг оруулна уу.";
  else if (title.length > TITLE_MAX) errors.title = `Гарчиг ${TITLE_MAX} тэмдэгтээс хэтрэхгүй.`;
  if (subtitle.length > SUBTITLE_MAX) errors.subtitle = `Дэд гарчиг ${SUBTITLE_MAX} тэмдэгтээс хэтрэхгүй.`;
  if (!slugs.has(slug)) errors.slug = "Холбох хуудсаа сонгоно уу.";
  if (!isHttpsUrl(imageUrl)) errors.imageUrl = "Зургийн холбоос https:// -ээр эхэлсэн байх ёстой.";

  if (Object.keys(errors).length) return { errors };
  return { data: { title, subtitle, slug, imageUrl, isVisible } };
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}
