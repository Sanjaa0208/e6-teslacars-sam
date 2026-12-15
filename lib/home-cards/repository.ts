import "server-only";
import { fileRepository } from "./file-repository";
import type { HomeCard, HomeCardInput } from "./types";

/**
 * Storage for the home page cards. Pages and admin actions only talk to this interface,
 * so moving to Supabase means adding a second implementation, not touching the UI.
 */
export interface HomeCardRepository {
  /** Why writes are impossible right now (shown in the admin), or null when they work. */
  readonly readOnlyReason: string | null;
  /** All cards, sorted by position. */
  list(): Promise<HomeCard[]>;
  get(id: string): Promise<HomeCard | null>;
  create(input: HomeCardInput): Promise<HomeCard>;
  update(id: string, input: HomeCardInput): Promise<HomeCard>;
  remove(id: string): Promise<void>;
  /** Swap with the neighbour above (-1) or below (1). */
  move(id: string, direction: -1 | 1): Promise<void>;
  setVisible(id: string, isVisible: boolean): Promise<void>;
}

export function homeCards(): HomeCardRepository {
  // Supabase: when it is connected, return the Supabase implementation here, e.g.
  // if (process.env.SUPABASE_URL) return supabaseRepository;
  return fileRepository;
}
