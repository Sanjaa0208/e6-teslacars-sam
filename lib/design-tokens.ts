// Design-token reference for /styleguide. Values mirror app/globals.css: change both together.

export type ThemedToken = { token: string; light: string; dark: string; use: string };
export type FixedToken = { token: string; value: string; use: string; against?: string };

/** Semantic tokens: change with [data-theme]. */
export const semanticTokens: ThemedToken[] = [
  { token: "surface", light: "#ffffff", dark: "#0b0b0c", use: "Хуудасны дэвсгэр" },
  { token: "panel", light: "#f4f4f4", dark: "#151517", use: "Карт, footer" },
  { token: "line", light: "#e2e2e2", dark: "#2a2a2e", use: "Hairline, хүрээ, хүснэгт" },
  { token: "ink", light: "#171a20", dark: "#f2f2f2", use: "Үндсэн бичвэр, гарчиг" },
  { token: "muted", light: "#5c5e62", dark: "#a3a3a8", use: "Туслах бичвэр, lead" },
  { token: "placeholder", light: "#e5e5e5", dark: "#222222", use: "Зураг ачааллах үеийн дэвсгэр" },
  { token: "hover", light: "rgba(0,0,0,.06)", dark: "#1f1f22", use: "Цэсний hover" },
];

/** Brand tokens: the same in every theme. Contrast is measured against `against`. */
export const brandTokens: FixedToken[] = [
  { token: "brand-blue", value: "#3e6ae1", use: "Гол үйлдлийн товч (цагаан бичвэртэй)", against: "#ffffff" },
  { token: "brand-red", value: "#e31937", use: "Брэндийн улаан. Нөөц, одоогоор ашиглаагүй", against: "#ffffff" },
  { token: "ghost", value: "rgba(244,244,244,.9)", use: "Зураг дээрх хоёрдогч товч" },
  { token: "on-ghost", value: "#171a20", use: "Ghost товчны бичвэр", against: "#f4f4f4" },
];

/** Text on photos: measured against black, the darkest point of the overlay gradients. */
export const photoTokens: FixedToken[] = [
  { token: "on-photo", value: "#ffffff", use: "Зураг дээрх гарчиг", against: "#000000" },
  { token: "on-photo-soft", value: "#e4e4e4", use: "Hero tagline, banner тайлбар", against: "#000000" },
  { token: "on-photo-muted", value: "#d0d0d0", use: "Stat label, tile дэд гарчиг", against: "#000000" },
];

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio such as "4.6:1", or null for non-hex values. */
export function contrast(a: string, b: string): string | null {
  if (!/^#[0-9a-f]{6}$/i.test(a) || !/^#[0-9a-f]{6}$/i.test(b)) return null;
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return `${((hi + 0.05) / (lo + 0.05)).toFixed(1)}:1`;
}

export const fontSizes = [
  { size: "12px", use: "Footer бичвэр" },
  { size: "13px", use: "Stat label, эх сурвалж, tile дэд гарчиг" },
  { size: "14px", use: "Цэс, товч" },
  { size: "15px", use: "Wordmark, картын бичвэр, хүснэгт" },
  { size: "17px", use: "Lead" },
  { size: "18px", use: "Картын гарчиг, нүүрний тайлбар" },
  { size: "22px", use: "Tile гарчиг" },
  { size: "26px", use: "Wide banner гарчиг" },
  { size: "30px", use: "Stat тоо" },
  { size: "clamp(28px, 4vw, 40px)", use: "Хэсгийн гарчиг h2" },
];

export const displaySizes = [
  { size: "clamp(36px, 6vw, 64px)", use: "Бүтээгдэхүүний hero h1" },
  { size: "clamp(36px, 6vw, 60px)", use: "Нүүр хуудасны h1" },
  { size: "clamp(16px, 2vw, 20px)", use: "Hero tagline" },
];

export const spacing = [4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 80, 88];

export const layout = [
  { token: "--spacing-nav", value: "64px", use: "Header-ийн өндөр, main-ийн дээд зай" },
  { token: "max-w-[1180px]", value: "1180px", use: "Бүтээгдэхүүний хэсгийн дээд өргөн" },
  { token: "max-w-[1240px]", value: "1240px", use: "Нүүр хуудасны grid-ийн дээд өргөн" },
  { token: "py-[88px] px-6", value: "88px / 24px", use: "Хэсгийн дээд, доод ба хажуугийн зай" },
  { token: "max-w-[760px]", value: "760px", use: "Lead бичвэрийн мөрийн урт" },
  { token: "max-[820px]", value: "820px", use: "Утасны breakpoint: цэс эвхэгдэнэ" },
];

export const radii = [
  { cls: "rounded-md", value: "6px", use: "Товч, цэсний холбоос, цэсний товч" },
  { cls: "rounded-xl", value: "12px", use: "Карт, нүүрний tile" },
  { cls: "rounded-[14px]", value: "14px", use: "Wide banner" },
  { cls: "rounded-full", value: "9999px", use: "Styleguide-ийн сэлгүүр, цэг" },
  { cls: "rounded-none", value: "0", use: "Бүтэн өргөнтэй hero" },
];
