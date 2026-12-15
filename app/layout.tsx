import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CalEmbed from "@/components/CalEmbed";
import { products } from "@/data/products";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tesla Cars — Танилцуулга",
};

const navItems = products.map((p) => ({ href: `/products/${p.slug}`, label: p.name }));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className="bg-surface font-sans leading-[1.6] text-ink">
        <Navbar items={navItems} />
        <main className="pt-nav">{children}</main>
        <Footer />
        <CalEmbed />
      </body>
    </html>
  );
}
