// A card in the home page grid. Mirrors the Supabase table in supabase/migrations/0001_home_cards.sql
// (columns are snake_case there: image_url, is_visible, updated_at).

export type HomeCard = {
  id: string;
  /** Product page the card links to: /products/{slug} */
  slug: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  /** Order in the grid, 0 first */
  position: number;
  isVisible: boolean;
  updatedAt: string;
};

export type HomeCardInput = Pick<HomeCard, "slug" | "title" | "subtitle" | "imageUrl" | "isVisible">;

export type CardFormErrors = Partial<Record<keyof HomeCardInput | "form", string>>;

export type CardFormState = {
  errors?: CardFormErrors;
};

export const TITLE_MAX = 40;
export const SUBTITLE_MAX = 80;
