import Link from "next/link";
import { ShoppingCart, MessageCircle } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { SITE_NAME } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-white">
              <ShoppingCart className="size-4" />
            </div>
            <span className="text-lg font-bold">{SITE_NAME}</span>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">
            Smart gadgets curated and delivered across Pakistan with fast Cash on Delivery.
          </p>
          <div className="mt-4 flex gap-2">
            {[FacebookIcon, InstagramIcon, MessageCircle].map((Icon, i) => (
              <span key={i} className="flex size-9 items-center justify-center rounded-full bg-[var(--bg-muted)] text-[var(--text-secondary)]">
                <Icon className="size-4" />
              </span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Shop</h4>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            <li><Link href="/products" className="hover:text-brand-600">All Products</Link></li>
            <li><Link href="/products?deals=1" className="hover:text-brand-600">Deals</Link></li>
            <li><Link href="/track-order" className="hover:text-brand-600">Track Order</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Company</h4>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            <li><Link href="/about" className="hover:text-brand-600">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-brand-600">Contact</Link></li>
            <li><Link href="/admin" className="hover:text-brand-600">Admin Panel</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Support</h4>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            <li>Free delivery on orders over PKR 2,000</li>
            <li>7 days easy returns</li>
            <li>24/7 customer support</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border-subtle)] py-4 text-center text-xs text-[var(--text-tertiary)]">
        © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
      </div>
    </footer>
  );
}
