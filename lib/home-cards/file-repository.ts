import "server-only";
import { randomUUID } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { HomeCardRepository } from "./repository";
import type { HomeCard, HomeCardInput } from "./types";

// Temporary storage until Supabase: a JSON file in the repo.
// Works with `npm run dev`. Vercel's file system is read-only, so there the admin can only read.

const FILE = path.join(process.cwd(), "data", "home-cards.json");

const readOnlyReason = process.env.VERCEL
  ? "Vercel дээр файл руу бичих боломжгүй тул одоогоор зөвхөн харах горимд байна. Supabase холбосны дараа засах боломжтой болно. Түр зуур локал дээр (npm run dev) засаад commit хийнэ үү."
  : null;

async function readAll(): Promise<HomeCard[]> {
  const cards = JSON.parse(await readFile(FILE, "utf8")) as HomeCard[];
  return cards.sort((a, b) => a.position - b.position);
}

async function writeAll(cards: HomeCard[]): Promise<void> {
  if (readOnlyReason) throw new Error(readOnlyReason);
  const ordered = cards.map((c, i) => ({ ...c, position: i }));
  await writeFile(FILE, JSON.stringify(ordered, null, 2) + "\n", "utf8");
}

function notFound(id: string): never {
  throw new Error(`Карт олдсонгүй: ${id}`);
}

export const fileRepository: HomeCardRepository = {
  readOnlyReason,

  list: readAll,

  async get(id) {
    return (await readAll()).find((c) => c.id === id) ?? null;
  },

  async create(input: HomeCardInput) {
    const cards = await readAll();
    const card: HomeCard = { ...input, id: randomUUID(), position: cards.length, updatedAt: new Date().toISOString() };
    await writeAll([...cards, card]);
    return card;
  },

  async update(id, input) {
    const cards = await readAll();
    const i = cards.findIndex((c) => c.id === id);
    if (i < 0) notFound(id);
    cards[i] = { ...cards[i], ...input, updatedAt: new Date().toISOString() };
    await writeAll(cards);
    return cards[i];
  },

  async remove(id) {
    const cards = await readAll();
    if (!cards.some((c) => c.id === id)) notFound(id);
    await writeAll(cards.filter((c) => c.id !== id));
  },

  async move(id, direction) {
    const cards = await readAll();
    const i = cards.findIndex((c) => c.id === id);
    if (i < 0) notFound(id);
    const j = i + direction;
    if (j < 0 || j >= cards.length) return;
    [cards[i], cards[j]] = [cards[j], cards[i]];
    await writeAll(cards);
  },

  async setVisible(id, isVisible) {
    const cards = await readAll();
    const card = cards.find((c) => c.id === id) ?? notFound(id);
    card.isVisible = isVisible;
    card.updatedAt = new Date().toISOString();
    await writeAll(cards);
  },
};
