import { genId, getDb, persist } from "./store";
import { slugify } from "@/lib/utils";
import type {
  Category,
  Customer,
  Order,
  OrderStatus,
  Product,
  Supplier,
  SupplierLog,
  VideoJob,
  SocialAccount,
  SocialPlatform,
  SocialPost,
  Address,
  PaymentMethod,
} from "./types";

// ---------- Settings ----------

export function getSettings() {
  return getDb().settings;
}

export function updateSettings(patch: Partial<import("./types").StoreSettings>) {
  const db = getDb();
  Object.assign(db.settings, patch);
  persist();
  return db.settings;
}

// ---------- Categories ----------

export function listCategories(): Category[] {
  return getDb().categories;
}

export function getCategory(id: string) {
  return getDb().categories.find((c) => c.id === id);
}

export function createCategory(input: { name: string; icon: string }) {
  const db = getDb();
  const category: Category = { id: genId("cat"), name: input.name, slug: slugify(input.name), icon: input.icon };
  db.categories.push(category);
  persist();
  return category;
}

export function updateCategory(id: string, patch: Partial<Pick<Category, "name" | "icon">>) {
  const db = getDb();
  const category = db.categories.find((c) => c.id === id);
  if (!category) return undefined;
  Object.assign(category, patch, patch.name ? { slug: slugify(patch.name) } : {});
  persist();
  return category;
}

export function deleteCategory(id: string) {
  const db = getDb();
  const before = db.categories.length;
  db.categories = db.categories.filter((c) => c.id !== id);
  persist();
  return db.categories.length < before;
}

export function productCountByCategory(categoryId: string) {
  return getDb().products.filter((p) => p.categoryId === categoryId).length;
}

// ---------- Products ----------

export interface ProductFilter {
  categoryId?: string;
  status?: string;
  search?: string;
  inStockOnly?: boolean;
}

export function listProducts(filter: ProductFilter = {}): Product[] {
  let items = getDb().products;
  if (filter.categoryId) items = items.filter((p) => p.categoryId === filter.categoryId);
  if (filter.status) items = items.filter((p) => p.status === filter.status);
  if (filter.inStockOnly) items = items.filter((p) => p.stock > 0);
  if (filter.search) {
    const q = filter.search.toLowerCase();
    items = items.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
  }
  return [...items].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getProduct(id: string) {
  return getDb().products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string) {
  return getDb().products.find((p) => p.slug === slug);
}

export type ProductInput = Omit<
  Product,
  "id" | "slug" | "sku" | "rating" | "reviewsCount" | "sold" | "createdAt" | "updatedAt"
> & { sku?: string };

export function createProduct(input: ProductInput): Product {
  const db = getDb();
  const now = new Date().toISOString();
  const product: Product = {
    ...input,
    id: genId("prod"),
    slug: slugify(input.name),
    sku: input.sku || `AC-${genId("").slice(-6).toUpperCase()}`,
    rating: 0,
    reviewsCount: 0,
    sold: 0,
    createdAt: now,
    updatedAt: now,
  };
  db.products.unshift(product);
  persist();
  return product;
}

export function updateProduct(id: string, patch: Partial<ProductInput>) {
  const db = getDb();
  const product = db.products.find((p) => p.id === id);
  if (!product) return undefined;
  Object.assign(product, patch, {
    slug: patch.name ? slugify(patch.name) : product.slug,
    updatedAt: new Date().toISOString(),
  });
  persist();
  return product;
}

export function deleteProduct(id: string) {
  const db = getDb();
  const before = db.products.length;
  db.products = db.products.filter((p) => p.id !== id);
  persist();
  return db.products.length < before;
}

// ---------- Customers ----------

export function listCustomers(): Customer[] {
  return getDb().customers;
}

export function getCustomer(id: string) {
  return getDb().customers.find((c) => c.id === id);
}

export function findOrCreateCustomer(address: Address): Customer {
  const db = getDb();
  let customer = db.customers.find((c) => c.email.toLowerCase() === address.email.toLowerCase());
  if (!customer) {
    customer = {
      id: genId("cust"),
      name: address.fullName,
      email: address.email,
      phone: address.phone,
      city: address.city,
      address: address.address,
      createdAt: new Date().toISOString(),
    };
    db.customers.push(customer);
  }
  return customer;
}

export function customerOrders(customerId: string) {
  return getDb().orders.filter((o) => o.customerId === customerId);
}

// ---------- Orders ----------

export function listOrders(filter: { status?: OrderStatus; customerId?: string } = {}): Order[] {
  let items = getDb().orders;
  if (filter.status) items = items.filter((o) => o.status === filter.status);
  if (filter.customerId) items = items.filter((o) => o.customerId === filter.customerId);
  return [...items].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getOrder(id: string) {
  return getDb().orders.find((o) => o.id === id || o.orderNumber === id);
}

export interface CheckoutInput {
  address: Address;
  items: Array<{ productId: string; qty: number }>;
  paymentMethod: PaymentMethod;
  discountCode?: string;
}

export function createOrderFromCheckout(input: CheckoutInput): Order {
  const db = getDb();
  const customer = findOrCreateCustomer(input.address);
  const items = input.items.map(({ productId, qty }) => {
    const product = db.products.find((p) => p.id === productId);
    if (!product) throw new Error(`Unknown product: ${productId}`);
    return { productId, name: product.name, image: product.images[0], price: product.price, qty };
  });
  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
  const shipping = subtotal > db.settings.freeShippingThreshold ? 0 : 200;
  const discount = input.discountCode ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + shipping - discount;
  const now = new Date().toISOString();
  const orderNumber = `AC-2026-${(1200 + db.orders.length + 1).toString()}`;

  const order: Order = {
    id: genId("order"),
    orderNumber,
    customerId: customer.id,
    customer: input.address,
    items,
    subtotal,
    shipping,
    discount,
    total,
    paymentMethod: input.paymentMethod,
    paymentStatus: input.paymentMethod === "cod" ? "pending" : "paid",
    status: "pending",
    timeline: [{ status: "pending", date: now, note: "Order placed by customer." }],
    createdAt: now,
    updatedAt: now,
  };
  db.orders.unshift(order);

  for (const it of items) {
    const product = db.products.find((p) => p.id === it.productId);
    if (product) {
      product.stock = Math.max(0, product.stock - it.qty);
      product.sold += it.qty;
      if (product.stock === 0) product.status = "out_of_stock";
    }
  }

  db.payments.unshift({
    id: genId("pay"),
    orderId: order.id,
    orderNumber: order.orderNumber,
    method: order.paymentMethod,
    amount: order.total,
    status: order.paymentStatus,
    transactionId: `TXN${Math.floor(Math.random() * 900000000 + 100000000)}`,
    createdAt: now,
  });

  persist();
  return order;
}

export function updateOrderStatus(id: string, status: OrderStatus, note?: string) {
  const db = getDb();
  const order = db.orders.find((o) => o.id === id || o.orderNumber === id);
  if (!order) return undefined;
  order.status = status;
  order.updatedAt = new Date().toISOString();
  order.timeline.push({ status, date: order.updatedAt, note });
  if (status === "delivered" && order.paymentMethod === "cod") order.paymentStatus = "paid";
  const payment = db.payments.find((p) => p.orderId === order.id);
  if (payment) payment.status = order.paymentStatus;
  persist();
  return order;
}

// ---------- Payments ----------

export function listPayments() {
  return [...getDb().payments].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

// ---------- Suppliers ----------

export function listSuppliers(): Supplier[] {
  return getDb().suppliers;
}

export function getSupplier(id: string) {
  return getDb().suppliers.find((s) => s.id === id);
}

export function createSupplier(input: Omit<Supplier, "id" | "createdAt" | "logs" | "productsSupplied">) {
  const db = getDb();
  const supplier: Supplier = { ...input, id: genId("sup"), createdAt: new Date().toISOString(), logs: [], productsSupplied: 0 };
  db.suppliers.push(supplier);
  persist();
  return supplier;
}

export function updateSupplier(id: string, patch: Partial<Supplier>) {
  const db = getDb();
  const supplier = db.suppliers.find((s) => s.id === id);
  if (!supplier) return undefined;
  Object.assign(supplier, patch);
  persist();
  return supplier;
}

export function addSupplierLog(id: string, log: SupplierLog) {
  const db = getDb();
  const supplier = db.suppliers.find((s) => s.id === id);
  if (!supplier) return undefined;
  supplier.logs.unshift(log);
  persist();
  return supplier;
}

// ---------- Videos ----------

export function listVideos(): VideoJob[] {
  return [...getDb().videos].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
}

export function getVideo(id: string) {
  return getDb().videos.find((v) => v.id === id);
}

export function createVideoJob(job: Omit<VideoJob, "id" | "createdAt" | "updatedAt">) {
  const db = getDb();
  const now = new Date().toISOString();
  const video: VideoJob = { ...job, id: genId("vid"), createdAt: now, updatedAt: now };
  db.videos.unshift(video);
  persist();
  return video;
}

export function updateVideoJob(id: string, patch: Partial<VideoJob>) {
  const db = getDb();
  const video = db.videos.find((v) => v.id === id);
  if (!video) return undefined;
  Object.assign(video, patch, { updatedAt: new Date().toISOString() });
  persist();
  return video;
}

// ---------- Social ----------

export function listSocialAccounts(): SocialAccount[] {
  return getDb().socialAccounts;
}

export function getSocialAccountByPlatform(platform: SocialPlatform) {
  return getDb().socialAccounts.find((a) => a.platform === platform);
}

export function upsertSocialAccount(platform: SocialPlatform, patch: Partial<SocialAccount>) {
  const db = getDb();
  let account = db.socialAccounts.find((a) => a.platform === platform);
  if (!account) {
    account = {
      id: genId("social"),
      platform,
      status: "disconnected",
      accountName: "",
      handle: "",
      stats: { videos: 0, posts: 0, scheduled: 0 },
    };
    db.socialAccounts.push(account);
  }
  Object.assign(account, patch);
  persist();
  return account;
}

export function disconnectSocialAccount(id: string) {
  const db = getDb();
  const account = db.socialAccounts.find((a) => a.id === id);
  if (!account) return undefined;
  account.status = "disconnected";
  account.accountName = "";
  account.handle = "";
  account.connectedAt = undefined;
  persist();
  return account;
}

export function listSocialPosts(): SocialPost[] {
  return [...getDb().socialPosts].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function createSocialPost(post: Omit<SocialPost, "id" | "createdAt">) {
  const db = getDb();
  const created: SocialPost = { ...post, id: genId("post"), createdAt: new Date().toISOString() };
  db.socialPosts.unshift(created);
  persist();
  return created;
}

// ---------- AI hunt results ----------

export function listAiHuntResults() {
  return [...getDb().aiHuntResults].sort((a, b) => b.score - a.score);
}

export function saveAiHuntResults(results: import("./types").AiHuntResult[]) {
  const db = getDb();
  db.aiHuntResults = [...results, ...db.aiHuntResults].slice(0, 50);
  persist();
  return db.aiHuntResults;
}

// ---------- Users ----------

export function listUsers() {
  return getDb().users;
}

export function getUserByEmail(email: string) {
  return getDb().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function getUserById(id: string) {
  return getDb().users.find((u) => u.id === id);
}
