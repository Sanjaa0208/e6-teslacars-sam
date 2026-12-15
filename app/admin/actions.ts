"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminConfigured, credentialsMatch, endSession, requireAdmin, startSession } from "@/lib/admin-auth";
import { homeCards } from "@/lib/home-cards/repository";
import type { CardFormState } from "@/lib/home-cards/types";
import { parseHomeCard } from "@/lib/home-cards/validate";

export type LoginState = { error?: string; email?: string };

export async function login(_prev: LoginState, fd: FormData): Promise<LoginState> {
  if (!adminConfigured())
    return { error: "ADMIN_EMAIL, ADMIN_PASSWORD тохируулаагүй байна (.env.local эсвэл Vercel-ийн Environment Variables)." };
  const email = String(fd.get("email") ?? "");
  const password = String(fd.get("password") ?? "");
  if (!credentialsMatch(email, password)) return { error: "Имэйл эсвэл нууц үг буруу байна.", email };
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/** Creates a card when id is null, otherwise updates it. */
export async function saveCard(id: string | null, _prev: CardFormState, fd: FormData): Promise<CardFormState> {
  await requireAdmin();
  const parsed = parseHomeCard(fd);
  if (parsed.errors) return { errors: parsed.errors };

  try {
    if (id) await homeCards().update(id, parsed.data);
    else await homeCards().create(parsed.data);
  } catch (e) {
    return { errors: { form: e instanceof Error ? e.message : "Хадгалж чадсангүй." } };
  }
  refresh();
  redirect("/admin");
}

export async function deleteCard(id: string) {
  await requireAdmin();
  await homeCards().remove(id);
  refresh();
}

export async function moveCard(id: string, direction: -1 | 1) {
  await requireAdmin();
  await homeCards().move(id, direction);
  refresh();
}

export async function setCardVisible(id: string, isVisible: boolean) {
  await requireAdmin();
  await homeCards().setVisible(id, isVisible);
  refresh();
}

/** The home page is static: rebuild it after every change. */
function refresh() {
  revalidatePath("/");
  revalidatePath("/admin");
}
