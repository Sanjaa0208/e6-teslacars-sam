import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Админ — Tesla Cars",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-[1000px] px-6 pt-12 pb-24">{children}</div>;
}
