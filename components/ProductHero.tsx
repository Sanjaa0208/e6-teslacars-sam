import Button from "@/components/Button";
import TestDriveButton from "@/components/TestDriveButton";
import Stats from "@/components/Stats";
import type { Product } from "@/data/products";

type Props = {
  product: Product;
  /** Full-screen on product pages; the styleguide passes a shorter height. */
  className?: string;
};

export default function ProductHero({ product, className = "min-h-[calc(100vh-var(--spacing-nav))]" }: Props) {
  return (
    <div
      className={`relative flex flex-col items-center justify-between bg-cover bg-center px-6 pt-[72px] pb-14 text-center text-on-photo after:absolute after:inset-0 after:bg-hero-fade after:content-[''] *:relative *:z-[1] ${className}`}
      style={{ backgroundImage: `url('${product.heroImage}')` }}
    >
      <div>
        <h1 className="text-[clamp(36px,6vw,64px)] font-semibold tracking-[-0.01em]">{product.name}</h1>
        <p className="mt-1.5 text-[clamp(16px,2vw,20px)] text-on-photo-soft">{product.tagline}</p>
      </div>
      <div>
        <Stats stats={product.stats} className="mb-7 justify-center" />
        <div className="flex flex-wrap justify-center gap-3.5">
          {product.primary.testDrive ? (
            <TestDriveButton model={product.name}>{product.primary.label}</TestDriveButton>
          ) : (
            <Button href={product.primary.href}>{product.primary.label}</Button>
          )}
          <Button href={product.secondary.href} variant="ghost">
            {product.secondary.label}
          </Button>
        </div>
      </div>
    </div>
  );
}
