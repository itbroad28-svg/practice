import Link from "next/link";
import { ShieldCheck, Truck, RotateCcw, Headset, ArrowRight } from "lucide-react";
import { Hero3D } from "@/components/storefront/Hero3D";
import { ProductCard } from "@/components/storefront/ProductCard";
import { listCategories, listProducts } from "@/lib/db/repo";

const TRUST_ITEMS = [
  { icon: Truck, title: "Free Delivery", detail: "On orders over PKR 2,000" },
  { icon: RotateCcw, title: "7 Days Returns", detail: "Easy return policy" },
  { icon: ShieldCheck, title: "Secure Payment", detail: "100% secure payment" },
  { icon: Headset, title: "24/7 Support", detail: "Always here to help" },
];

export default async function HomePage() {
  const categories = listCategories();
  const products = listProducts({ status: "active" }).slice(0, 8);

  return (
    <div>
      <section className="border-b border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-surface)] to-[var(--bg-surface-2)]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-5xl">
              Smart Gadgets for <span className="text-brand-600">Smart Life</span>
            </h1>
            <p className="mt-4 max-w-md text-[var(--text-secondary)]">
              Discover the latest tech products with best prices and premium quality — delivered fast across
              Pakistan with Cash on Delivery.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/products" className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-pop)] hover:bg-brand-700">
                Shop Now
              </Link>
              <Link href="/products?deals=1" className="rounded-xl border border-[var(--border-subtle)] px-6 py-3 text-sm font-semibold hover:bg-[var(--bg-muted)]">
                View Deals
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {TRUST_ITEMS.map((t) => (
                <div key={t.title} className="flex items-start gap-2">
                  <t.icon className="mt-0.5 size-5 shrink-0 text-brand-600" />
                  <div>
                    <p className="text-xs font-semibold">{t.title}</p>
                    <p className="text-[11px] text-[var(--text-tertiary)]">{t.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Hero3D />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">Shop by Category</h2>
          <Link href="/products" className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
            View All <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-4 gap-4 sm:grid-cols-8">
          {categories.map((c) => (
            <Link key={c.id} href={`/products?category=${c.id}`} className="flex flex-col items-center gap-2 rounded-xl p-3 text-center hover:bg-[var(--bg-muted)]">
              <div className="flex size-14 items-center justify-center rounded-full bg-[var(--bg-surface-2)] text-2xl">{c.icon}</div>
              <span className="text-xs font-medium">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">Featured Products</h2>
          <Link href="/products" className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
            View All <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="bg-brand-700 py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 sm:grid-cols-4">
          {[
            { title: "Trusted by Thousands", detail: "Quality products you can trust" },
            { title: "Best Prices", detail: "Get the best deals always" },
            { title: "Fast Delivery", detail: "Quick & reliable delivery" },
            { title: "Secure Shopping", detail: "Your data is protected" },
          ].map((t) => (
            <div key={t.title} className="text-center text-white sm:text-left">
              <p className="text-sm font-bold">{t.title}</p>
              <p className="text-xs text-white/75">{t.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
