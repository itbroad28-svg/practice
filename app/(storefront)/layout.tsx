import { Header } from "@/components/storefront/Header";
import { Footer } from "@/components/storefront/Footer";
import { CartProvider } from "@/lib/cart-context";
import { listCategories } from "@/lib/db/repo";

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
