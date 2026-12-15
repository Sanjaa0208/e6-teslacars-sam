import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <div className="mx-auto max-w-[380px] pt-10">
      <h1 className="text-[28px] font-semibold">Админ нэвтрэх</h1>
      <p className="mt-1 mb-6 text-[15px] text-muted">Нүүр хуудасны машины картуудыг удирдана.</p>
      {adminConfigured() ? (
        <LoginForm />
      ) : (
        <p className="rounded-xl border border-line bg-panel p-4 text-[14px]">
          Нэвтрэх боломжгүй: <code className="font-mono">ADMIN_EMAIL</code>, <code className="font-mono">ADMIN_PASSWORD</code>{" "}
          тохируулаагүй байна. Локал дээр{" "}
          <code className="font-mono">.env.local</code>, Vercel дээр Project Settings → Environment Variables-д нэмнэ үү.
        </p>
      )}
    </div>
  );
}
