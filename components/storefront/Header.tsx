"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, User, ShoppingCart, Menu, Truck, X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Category } from "@/lib/db/types";
import { useCart } from "@/lib/cart-context";
import { CartDrawer } from "@/components/storefront/CartDrawer";
import { SITE_NAME } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/products" },
  { label: "Deals", href: "/products?deals=1" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header({ categories }: { categories: Category[] }) {
  const { count } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <button onClick={() => setMobileOpen(true)} className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] lg:hidden">
            <Menu className="size-5" />
          </button>

          <Link href="/" className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-white">
              <ShoppingCart className="size-4" />
            </div>
            <span className="hidden text-lg font-bold text-[var(--text-primary)] sm:inline">{SITE_NAME}</span>
          </Link>

          <div className="relative hidden lg:block">
            <button
              onClick={() => setCatOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              <Menu className="size-4" /> All Categories <ChevronDown className="size-3.5" />
            </button>
            <AnimatePresence>
              {catOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setCatOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="card-surface absolute left-0 z-40 mt-2 w-56 overflow-hidden py-1.5"
                  >
                    {categories.map((c) => (
                      <Link
                        key={c.id}
                        href={`/products?category=${c.id}`}
                        onClick={() => setCatOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-[var(--bg-muted)]"
                      >
                        <span>{c.icon}</span> {c.name}
                      </Link>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden flex-1 md:block">
            <div className="relative mx-auto max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
              <form action="/products" className="contents">
                <input
                  name="q"
                  placeholder="Search for products, categories..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
                />
              </form>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <Link href="/track-order" className="hidden items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] md:flex">
              <Truck className="size-4" /> Track Order
            </Link>
            <Link href="/account" className="flex size-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]">
              <User className="size-5" />
            </Link>
            <button onClick={() => setCartOpen(true)} className="relative flex size-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]">
              <ShoppingCart className="size-5" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-[var(--border-subtle)] lg:block">
          <div className="mx-auto flex max-w-7xl gap-6 px-6 py-2.5 text-sm font-medium text-[var(--text-secondary)]">
            {NAV_LINKS.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-brand-600">
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.div
              className="fixed inset-y-0 left-0 z-50 w-72 bg-[var(--bg-surface)] p-5"
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-lg font-bold">{SITE_NAME}</span>
                <button onClick={() => setMobileOpen(false)}>
                  <X className="size-5" />
                </button>
              </div>
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((l) => (
                  <Link key={l.label} href={l.href} onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-[var(--bg-muted)]">
                    {l.label}
                  </Link>
                ))}
                <div className="my-2 h-px bg-[var(--border-subtle)]" />
                {categories.map((c) => (
                  <Link key={c.id} href={`/products?category=${c.id}`} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-[var(--bg-muted)]">
                    <span>{c.icon}</span> {c.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
