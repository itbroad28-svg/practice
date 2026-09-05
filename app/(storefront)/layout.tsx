import { Header } from "@/components/storefront/Header";
import { Footer } from "@/components/storefront/Footer";
import { CartProvider } from "@/lib/cart-context";
import { listCategories } from "@/lib/db/repo";

// The catalog/settings are read straight from the JSON store on every
// request (no external cache), so these routes must stay dynamic — otherwise
// Next would prerender them once at build time and admin edits would never
// show up on the storefront without a full rebuild.
export const dynamic = "force-dynamic";

export default async function StorefrontLayout({ children }: { children: React.ReactNode }) {
  const categories = listCategories();

  return (
    <CartProvider>
      <Header categories={categories} />
      <main>{children}</main>
      <Footer />
    </CartProvider>
  );
}
