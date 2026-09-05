export type Role = "super_admin" | "admin" | "staff";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  avatarUrl?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export type ProductStatus = "active" | "draft" | "archived" | "out_of_stock";

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  categoryId: string;
  price: number;
  compareAtPrice?: number;
  costPrice: number;
  stock: number;
  images: string[];
  colorway: string;
  description: string;
  specs: ProductSpec[];
  rating: number;
  reviewsCount: number;
  sold: number;
  status: ProductStatus;
  supplierId: string;
  tags: string[];
  aiScore?: number;
  trending?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  createdAt: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "cod" | "card" | "easypaisa";
export type PaymentStatus = "paid" | "pending" | "refunded" | "failed";

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  qty: number;
}

export interface OrderTimelineEntry {
  status: OrderStatus;
  date: string;
  note?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customer: Address;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  supplierId?: string;
  timeline: OrderTimelineEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  orderId: string;
  orderNumber: string;
  method: PaymentMethod;
  amount: number;
  status: PaymentStatus;
  transactionId: string;
  createdAt: string;
}

export interface SupplierLog {
  date: string;
  type: "restock" | "delay" | "quality" | "info";
  message: string;
}

export interface Supplier {
  id: string;
  name: string;
  markazName: string;
  contactPerson: string;
  phone: string;
  email: string;
  city: string;
  rating: number;
  productsSupplied: number;
  logs: SupplierLog[];
  createdAt: string;
}

export type VideoStage =
  | "script"
  | "voice"
  | "media"
  | "rendering"
  | "ready"
  | "published"
  | "failed";

export interface VideoScript {
  english: string;
  urdu: string;
  hook: string;
  cta: string;
}

export interface VideoJob {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  stage: VideoStage;
  progress: number;
  script?: VideoScript;
  voiceUrl?: string;
  outputUrl?: string;
  durationSec?: number;
  error?: string;
  createdAt: string;
  updatedAt: string;
}

export type SocialPlatform = "tiktok" | "facebook" | "instagram";

export interface SocialAccount {
  id: string;
  platform: SocialPlatform;
  status: "connected" | "disconnected" | "pending";
  accountName: string;
  handle: string;
  connectedAt?: string;
  stats: { videos: number; posts: number; scheduled: number };
  /** Present only when connected via real OAuth credentials — never sent to the client. */
  accessToken?: string;
  pageId?: string;
  igUserId?: string;
}

export type SocialPostStatus = "scheduled" | "published" | "failed";

export interface SocialPost {
  id: string;
  platform: SocialPlatform;
  videoId: string;
  productId: string;
  productName: string;
  caption: string;
  status: SocialPostStatus;
  scheduledFor?: string;
  publishedAt?: string;
  error?: string;
  createdAt: string;
}

export interface AiHuntResult {
  id: string;
  productId: string;
  productName: string;
  image: string;
  categoryId: string;
  supplierPrice: number;
  suggestedPrice: number;
  potentialProfit: number;
  score: number;
  trending: boolean;
  reasons: string[];
  createdAt: string;
}

export interface SystemComponentStatus {
  key: string;
  name: string;
  status: "operational" | "degraded" | "down";
  detail: string;
}

export interface StoreSettings {
  siteName: string;
  supportEmail: string;
  supportPhone: string;
  freeShippingThreshold: number;
  codEnabled: boolean;
  cardEnabled: boolean;
  easypaisaEnabled: boolean;
}

export interface Database {
  meta: { seededAt: string; version: number };
  settings: StoreSettings;
  users: AdminUser[];
  categories: Category[];
  products: Product[];
  customers: Customer[];
  orders: Order[];
  payments: Payment[];
  suppliers: Supplier[];
  videos: VideoJob[];
  socialAccounts: SocialAccount[];
  socialPosts: SocialPost[];
  aiHuntResults: AiHuntResult[];
}
