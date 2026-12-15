"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={formAction} className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-[14px] font-medium">Имэйл</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="username"
          defaultValue={state.email}
          className="w-full rounded-md border border-line bg-surface px-3 py-2 text-[15px]"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[14px] font-medium">Нууц үг</span>
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full rounded-md border border-line bg-surface px-3 py-2 text-[15px]"
        />
      </label>
      {state.error && <p className="text-[13px] text-brand-red">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="w-full cursor-pointer rounded-md bg-brand-blue px-6 py-2.5 text-[14px] font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Шалгаж байна…" : "Нэвтрэх"}
      </button>
    </form>
  );
}
