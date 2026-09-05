import bcrypt from "bcryptjs";
import { slugify } from "@/lib/utils";
import type {
  AdminUser,
  AiHuntResult,
  Category,
  Customer,
  Database,
  Order,
  OrderStatus,
  Payment,
  PaymentMethod,
  Product,
  SocialAccount,
  SocialPost,
  Supplier,
  VideoJob,
} from "./types";

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || "broadtelemarketing@gmail.com";
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || "admin123";

function daysAgo(n: number, hourOffset = 0) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(9 + hourOffset, 15, 0, 0);
  return d.toISOString();
}

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const CATEGORY_SEED: Array<Omit<Category, "id" | "slug">> = [
  { name: "Smart Watches", icon: "⌚" },
  { name: "Earbuds", icon: "🎧" },
  { name: "Cameras", icon: "📷" },
  { name: "Accessories", icon: "🔌" },
  { name: "Gaming", icon: "🎮" },
  { name: "Laptops", icon: "💻" },
  { name: "Mobile Phones", icon: "📱" },
  { name: "More", icon: "🛍️" },
];

const SUPPLIER_SEED: Array<Omit<Supplier, "id" | "createdAt" | "logs" | "productsSupplied">> = [
  { name: "Al-Karam Electronics Markaz", markazName: "Hafeez Center Markaz", contactPerson: "Imran Sheikh", phone: "+92 300 1112233", email: "sales@alkaram-markaz.pk", city: "Lahore", rating: 4.6 },
  { name: "Zainab Traders", markazName: "Hall Road Markaz", contactPerson: "Zainab Bibi", phone: "+92 301 2223344", email: "orders@zainabtraders.pk", city: "Lahore", rating: 4.3 },
  { name: "Rehman Gadget Wholesalers", markazName: "Karachi Electronics Market", contactPerson: "Abdul Rehman", phone: "+92 321 3334455", email: "wholesale@rehmangadgets.pk", city: "Karachi", rating: 4.8 },
  { name: "Bilal Tech Supply Co.", markazName: "Saddar Markaz", contactPerson: "Bilal Ahmed", phone: "+92 333 4445566", email: "bilal@techsupplyco.pk", city: "Rawalpindi", rating: 4.1 },
  { name: "Noor Import House", markazName: "Karkhano Market", contactPerson: "Noor ul Ain", phone: "+92 345 5556677", email: "info@noorimport.pk", city: "Peshawar", rating: 4.5 },
];

interface ProductTemplate {
  name: string;
  categoryName: string;
  price: number;
  compareAtPrice?: number;
  costPrice: number;
  colorway: string;
  description: string;
  specs: Array<[string, string]>;
  tags: string[];
}

const PRODUCT_TEMPLATES: ProductTemplate[] = [
  { name: "Smart Watch Series 8", categoryName: "Smart Watches", price: 25000, compareAtPrice: 33000, costPrice: 14500, colorway: "Black", description: "Advanced health tracking, GPS, always-on display, water resistant and more.", specs: [["Display", "1.9\" AMOLED"], ["Battery", "36 hours"], ["Water resistance", "50m"], ["Connectivity", "Bluetooth 5.3"]], tags: ["bestseller", "trending"] },
  { name: "Fitness Band Pro X", categoryName: "Smart Watches", price: 8500, compareAtPrice: 11000, costPrice: 4200, colorway: "Midnight Blue", description: "Lightweight fitness band with heart-rate, SpO2 and sleep tracking.", specs: [["Display", "AMOLED"], ["Battery", "14 days"], ["Water resistance", "5ATM"]], tags: ["fitness"] },
  { name: "Classic Chrono Watch", categoryName: "Smart Watches", price: 15900, costPrice: 8800, colorway: "Silver", description: "Hybrid smartwatch with a classic analog face and smart notifications.", specs: [["Display", "Hybrid analog"], ["Battery", "20 days"]], tags: [] },
  { name: "Wireless Earbuds Pro", categoryName: "Earbuds", price: 14800, compareAtPrice: 17500, costPrice: 8200, colorway: "White", description: "Active noise cancellation, transparency mode, and 30h total battery life.", specs: [["Driver", "11mm dynamic"], ["ANC", "Yes, -35dB"], ["Battery", "6h + 24h case"], ["Charging", "USB-C + Wireless"]], tags: ["bestseller", "trending"] },
  { name: "Bass Boost TWS", categoryName: "Earbuds", price: 6200, compareAtPrice: 8900, costPrice: 3100, colorway: "Black", description: "Punchy bass earbuds built for gaming and music with low-latency mode.", specs: [["Latency", "60ms game mode"], ["Battery", "5h + 20h case"]], tags: ["gaming"] },
  { name: "Sport Neckband Earphones", categoryName: "Earbuds", price: 3400, costPrice: 1600, colorway: "Red", description: "Sweat-resistant neckband earphones with magnetic buds.", specs: [["Battery", "18 hours"], ["Water resistance", "IPX5"]], tags: [] },
  { name: "4K Action Camera", categoryName: "Cameras", price: 15600, compareAtPrice: 19500, costPrice: 9000, colorway: "Black", description: "4K60fps action camera with EIS stabilization and waterproof case.", specs: [["Video", "4K @ 60fps"], ["Stabilization", "6-axis EIS"], ["Waterproof", "10m with case"]], tags: ["trending"] },
  { name: "1080p WiFi Security Camera", categoryName: "Cameras", price: 5200, costPrice: 2600, colorway: "White", description: "Indoor pan-tilt WiFi camera with night vision and two-way audio.", specs: [["Resolution", "1080p"], ["Night vision", "10m"]], tags: [] },
  { name: "Mini Vlogging Camera", categoryName: "Cameras", price: 22500, compareAtPrice: 27000, costPrice: 14000, colorway: "Grey", description: "Compact vlogging camera with flip screen and built-in mic.", specs: [["Sensor", "1-inch CMOS"], ["Video", "4K30"]], tags: [] },
  { name: "RGB Mechanical Keyboard", categoryName: "Accessories", price: 8100, compareAtPrice: 9600, costPrice: 4400, colorway: "Black", description: "Hot-swappable mechanical keyboard with per-key RGB lighting.", specs: [["Switches", "Red linear, hot-swap"], ["Backlight", "16.8M RGB"]], tags: ["bestseller"] },
  { name: "USB-C Hub 8-in-1", categoryName: "Accessories", price: 3100, compareAtPrice: 3900, costPrice: 1500, colorway: "Space Grey", description: "8-in-1 USB-C hub with HDMI 4K, PD 100W, and SD card reader.", specs: [["Ports", "8-in-1"], ["HDMI", "4K@60Hz"], ["PD", "100W passthrough"]], tags: [] },
  { name: "Fast Wireless Charger Stand", categoryName: "Accessories", price: 4200, costPrice: 2000, colorway: "Black", description: "15W fast wireless charging stand compatible with most phones and cases.", specs: [["Output", "15W max"], ["Compatibility", "Qi-enabled devices"]], tags: [] },
  { name: "Gaming Mouse RGB", categoryName: "Gaming", price: 4200, compareAtPrice: 6000, costPrice: 2000, colorway: "Black", description: "16000 DPI optical gaming mouse with 7 programmable buttons.", specs: [["Sensor", "16000 DPI optical"], ["Buttons", "7 programmable"]], tags: ["bestseller", "gaming"] },
  { name: "Gaming Headset 7.1", categoryName: "Gaming", price: 7800, compareAtPrice: 8900, costPrice: 4100, colorway: "Black/Red", description: "Surround sound gaming headset with noise-cancelling mic.", specs: [["Sound", "7.1 virtual surround"], ["Mic", "Detachable noise-cancelling"]], tags: ["trending"] },
  { name: "Pro Gaming Controller", categoryName: "Gaming", price: 9500, costPrice: 5300, colorway: "White", description: "Wireless controller with hall-effect sticks and back paddles.", specs: [["Connectivity", "Bluetooth + USB-C"], ["Battery", "20 hours"]], tags: [] },
  { name: "UltraSlim Laptop 14\"", categoryName: "Laptops", price: 185000, compareAtPrice: 210000, costPrice: 145000, colorway: "Silver", description: "14-inch ultraslim laptop with all-day battery and fast SSD storage.", specs: [["CPU", "8-core"], ["RAM", "16GB"], ["Storage", "512GB SSD"]], tags: [] },
  { name: "Gaming Laptop 15\" RTX", categoryName: "Laptops", price: 365000, compareAtPrice: 399000, costPrice: 305000, colorway: "Black", description: "15.6-inch 165Hz gaming laptop with discrete RTX graphics.", specs: [["Display", "165Hz QHD"], ["GPU", "8GB dedicated"]], tags: ["trending"] },
  { name: "Budget Notebook 11\"", categoryName: "Laptops", price: 62000, costPrice: 48000, colorway: "Blue", description: "Lightweight notebook for study and everyday browsing.", specs: [["RAM", "8GB"], ["Storage", "256GB SSD"]], tags: [] },
  { name: "Flagship Phone X Pro", categoryName: "Mobile Phones", price: 249000, compareAtPrice: 269000, costPrice: 210000, colorway: "Titanium", description: "Flagship smartphone with triple camera and 120Hz AMOLED display.", specs: [["Display", "6.7\" 120Hz AMOLED"], ["Camera", "50MP triple"], ["Battery", "5000mAh"]], tags: ["trending"] },
  { name: "Mid-Range Phone Lite", categoryName: "Mobile Phones", price: 68000, compareAtPrice: 74000, costPrice: 52000, colorway: "Emerald Green", description: "Great value mid-range phone with a big battery and smooth 90Hz display.", specs: [["Display", "6.5\" 90Hz"], ["Battery", "5000mAh"]], tags: ["bestseller"] },
  { name: "Rugged Phone Outdoor", categoryName: "Mobile Phones", price: 92000, costPrice: 71000, colorway: "Camo Green", description: "Shockproof, waterproof rugged phone for outdoor and industrial use.", specs: [["Protection", "IP68 / MIL-STD-810G"], ["Battery", "8000mAh"]], tags: [] },
  { name: "Bluetooth Speaker Boom", categoryName: "More", price: 6900, compareAtPrice: 8900, costPrice: 3400, colorway: "Black", description: "Portable Bluetooth speaker with deep bass and 12h playtime.", specs: [["Output", "20W"], ["Battery", "12 hours"], ["Water resistance", "IPX6"]], tags: ["bestseller"] },
  { name: "LED Ring Light Kit", categoryName: "More", price: 4600, costPrice: 2200, colorway: "White", description: "10-inch dimmable ring light kit with phone holder for content creation.", specs: [["Size", "10 inch"], ["Modes", "3 color temperature"]], tags: [] },
  { name: "Portable Power Bank 20000mAh", categoryName: "More", price: 5400, compareAtPrice: 6500, costPrice: 2800, colorway: "Black", description: "20000mAh power bank with 22.5W fast charging, dual USB output.", specs: [["Capacity", "20000mAh"], ["Output", "22.5W fast charge"]], tags: [] },
];

export function createSeedDatabase(): Database {
  const now = new Date().toISOString();

  const categories: Category[] = CATEGORY_SEED.map((c, i) => ({
    id: `cat_${i + 1}`,
    slug: slugify(c.name),
    ...c,
  }));
  const categoryIdByName = new Map(categories.map((c) => [c.name, c.id]));

  const suppliers: Supplier[] = SUPPLIER_SEED.map((s, i) => ({
    id: `sup_${i + 1}`,
    createdAt: daysAgo(120 + i * 10),
    productsSupplied: 0,
    logs: [
      { date: daysAgo(rand(1, 10)), type: "restock", message: `Restocked inventory batch #${rand(100, 999)}` },
      { date: daysAgo(rand(11, 25)), type: "info", message: "Updated wholesale price list for the season." },
      ...(i === 1 ? [{ date: daysAgo(rand(3, 8)), type: "delay" as const, message: "Shipment delayed by 2 days due to customs clearance." }] : []),
    ],
    ...s,
  }));

  const products: Product[] = PRODUCT_TEMPLATES.map((t, i) => {
    const sold = rand(20, 520);
    const stock = rand(0, 200);
    const supplier = pick(suppliers, i);
    supplier.productsSupplied += 1;
    const createdAt = daysAgo(rand(30, 200));
    return {
      id: `prod_${i + 1}`,
      name: t.name,
      slug: slugify(t.name),
      sku: `AC-${(i + 1).toString().padStart(4, "0")}`,
      categoryId: categoryIdByName.get(t.categoryName)!,
      price: t.price,
      compareAtPrice: t.compareAtPrice,
      costPrice: t.costPrice,
      stock,
      images: [t.name, `${t.name} angle 2`, `${t.name} angle 3`],
      colorway: t.colorway,
      description: t.description,
      specs: t.specs.map(([label, value]) => ({ label, value })),
      rating: Math.round((3.6 + Math.random() * 1.4) * 10) / 10,
      reviewsCount: rand(12, 340),
      sold,
      status: stock === 0 ? "out_of_stock" : "active",
      supplierId: supplier.id,
      tags: t.tags,
      aiScore: t.tags.includes("trending") || t.tags.includes("bestseller") ? rand(70, 92) : rand(40, 69),
      trending: t.tags.includes("trending"),
      createdAt,
      updatedAt: createdAt,
    };
  });

  const CUSTOMER_SEED = [
    { name: "Ali Raza", city: "Lahore" },
    { name: "Sana Khan", city: "Karachi" },
    { name: "Usman Ali", city: "Rawalpindi" },
    { name: "Fatima Noor", city: "Islamabad" },
    { name: "Ahmed Khan", city: "Faisalabad" },
    { name: "Ayesha Siddiqui", city: "Multan" },
    { name: "Bilal Hussain", city: "Lahore" },
    { name: "Hina Malik", city: "Karachi" },
    { name: "Zeeshan Tariq", city: "Peshawar" },
    { name: "Mahnoor Iqbal", city: "Sialkot" },
  ];
  const customers: Customer[] = CUSTOMER_SEED.map((c, i) => ({
    id: `cust_${i + 1}`,
    name: c.name,
    email: `${slugify(c.name)}@example.com`,
    phone: `+92 3${rand(0, 9)}${rand(0, 9)} ${rand(1000000, 9999999)}`,
    city: c.city,
    address: `House ${rand(1, 300)}, Street ${rand(1, 40)}, ${c.city}`,
    createdAt: daysAgo(rand(30, 250)),
  }));

  const STATUS_WEIGHTS: OrderStatus[] = [
    ...Array(12).fill("pending"),
    ...Array(25).fill("confirmed"),
    ...Array(31).fill("processing"),
    ...Array(20).fill("shipped"),
    ...Array(12).fill("delivered"),
  ];
  const PAYMENT_METHODS: PaymentMethod[] = ["cod", "cod", "cod", "card", "easypaisa"];

  const orders: Order[] = [];
  const payments: Payment[] = [];
  const ORDER_COUNT = 42;
  for (let i = 0; i < ORDER_COUNT; i++) {
    const customer = pick(customers, (i * 3) % customers.length);
    const itemCount = rand(1, 3);
    const items = Array.from({ length: itemCount }).map(() => {
      const p = products[rand(0, products.length - 1)];
      return { productId: p.id, name: p.name, image: p.images[0], price: p.price, qty: rand(1, 2) };
    });
    const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
    const shipping = subtotal > 30000 ? 0 : 200;
    const discount = Math.random() > 0.65 ? Math.round(subtotal * 0.05) : 0;
    const total = subtotal + shipping - discount;
    const status = pick(STATUS_WEIGHTS, (i * 7) % STATUS_WEIGHTS.length);
    const method = pick(PAYMENT_METHODS, i % PAYMENT_METHODS.length);
    const createdAt = daysAgo(rand(0, 12), rand(-4, 4));
    const orderNumber = `AC-2026-${(1200 + i).toString()}`;

    const timeline: Order["timeline"] = [{ status: "pending", date: createdAt, note: "Order placed by customer." }];
    const stageOrder: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered"];
    const reachedIndex = stageOrder.indexOf(status);
    for (let s = 1; s <= reachedIndex; s++) {
      timeline.push({ status: stageOrder[s], date: daysAgo(rand(0, 11), rand(-4, 4)) });
    }
    if (status === "cancelled") timeline.push({ status: "cancelled", date: createdAt, note: "Cancelled by customer." });

    const order: Order = {
      id: `order_${i + 1}`,
      orderNumber,
      customerId: customer.id,
      customer: {
        fullName: customer.name,
        phone: customer.phone,
        email: customer.email,
        address: customer.address,
        city: customer.city,
        postalCode: `${rand(10000, 59999)}`,
        country: "Pakistan",
      },
      items,
      subtotal,
      shipping,
      discount,
      total,
      paymentMethod: method,
      paymentStatus: method === "cod" ? (status === "delivered" ? "paid" : "pending") : "paid",
      status,
      supplierId: products.find((p) => p.id === items[0].productId)?.supplierId,
      timeline,
      createdAt,
      updatedAt: timeline[timeline.length - 1].date,
    };
    orders.push(order);
    payments.push({
      id: `pay_${i + 1}`,
      orderId: order.id,
      orderNumber: order.orderNumber,
      method: order.paymentMethod,
      amount: order.total,
      status: order.paymentStatus,
      transactionId: `TXN${rand(100000000, 999999999)}`,
      createdAt: order.createdAt,
    });
  }

  const topProducts = [...products].sort((a, b) => b.sold - a.sold).slice(0, 6);
  const aiHuntResults: AiHuntResult[] = topProducts.map((p, i) => ({
    id: `hunt_${i + 1}`,
    productId: p.id,
    productName: p.name,
    image: p.images[0],
    categoryId: p.categoryId,
    supplierPrice: p.costPrice,
    suggestedPrice: p.price,
    potentialProfit: (p.price - p.costPrice) * rand(80, 200),
    score: p.aiScore ?? rand(60, 90),
    trending: !!p.trending,
    reasons: [
      "High search demand in the last 7 days",
      "Strong margin vs. supplier cost",
      "Low competitor saturation on social platforms",
    ],
    createdAt: daysAgo(rand(0, 5)),
  })).sort((a, b) => b.score - a.score);

  const videoProducts = topProducts.slice(0, 8);
  const VIDEO_STAGES: VideoJob["stage"][] = ["ready", "ready", "published", "published", "published", "rendering", "media", "voice"];
  const videos: VideoJob[] = videoProducts.map((p, i) => {
    const stage = VIDEO_STAGES[i % VIDEO_STAGES.length];
    const progressByStage: Record<VideoJob["stage"], number> = {
      script: 15, voice: 35, media: 55, rendering: 80, ready: 100, published: 100, failed: 40,
    };
    return {
      id: `vid_${i + 1}`,
      productId: p.id,
      productName: p.name,
      productImage: p.images[0],
      stage,
      progress: progressByStage[stage],
      script: {
        hook: `Kya aap ${p.name} ke baare mein jaante hain?`,
        english: `Meet the ${p.name} — ${p.description} Get yours today at ${p.price.toLocaleString()} PKR with fast Cash on Delivery across Pakistan!`,
        urdu: `Ye hai ${p.name} — behtareen quality aur shandar features ke sath. Sirf PKR ${p.price.toLocaleString()} mein, Cash on Delivery ki sahulat ke sath poore Pakistan mein!`,
        cta: "Abhi Buy Now par click karein!",
      },
      error:
        stage === "ready" || stage === "published"
          ? "Demo seed data: this sample job was never actually rendered. Create a new video to render a real .mp4 with ffmpeg."
          : undefined,
      durationSec: 28,
      createdAt: daysAgo(rand(0, 6)),
      updatedAt: daysAgo(rand(0, 2)),
    };
  });

  const socialAccounts: SocialAccount[] = [
    { id: "social_tiktok", platform: "tiktok", status: "connected", accountName: "AutoCommerce PK", handle: "@autocommerce.pk", connectedAt: daysAgo(45), stats: { videos: 12, posts: 0, scheduled: 6 } },
    { id: "social_facebook", platform: "facebook", status: "connected", accountName: "AutoCommerce Store", handle: "autocommerce.pk", connectedAt: daysAgo(60), stats: { videos: 0, posts: 18, scheduled: 9 } },
    { id: "social_instagram", platform: "instagram", status: "connected", accountName: "AutoCommerce", handle: "@autocommerce.pk", connectedAt: daysAgo(40), stats: { videos: 15, posts: 0, scheduled: 7 } },
  ];

  const publishedVideos = videos.filter((v) => v.stage === "published");
  const socialPosts: SocialPost[] = publishedVideos.flatMap((v, i) =>
    (["tiktok", "facebook", "instagram"] as const).slice(0, 2).map((platform, j) => ({
      id: `post_${i + 1}_${j + 1}`,
      platform,
      videoId: v.id,
      productId: v.productId,
      productName: v.productName,
      caption: `${v.productName} — ab available hai! Order karein abhi, Cash on Delivery ke sath. #AutoCommerce #Pakistan`,
      status: (i + j) % 4 === 0 ? "scheduled" : "published",
      scheduledFor: (i + j) % 4 === 0 ? daysAgo(-rand(1, 3)) : undefined,
      publishedAt: (i + j) % 4 === 0 ? undefined : daysAgo(rand(0, 5)),
      createdAt: daysAgo(rand(0, 6)),
    }))
  );

  const passwordHash = bcrypt.hashSync(ADMIN_PASSWORD, 10);
  const users: AdminUser[] = [
    {
      id: "user_1",
      name: "Admin",
      email: ADMIN_EMAIL,
      passwordHash,
      role: "super_admin",
      createdAt: now,
    },
  ];

  return {
    meta: { seededAt: now, version: 1 },
    settings: {
      siteName: "AutoCommerce",
      supportEmail: ADMIN_EMAIL,
      supportPhone: "+92 300 1234567",
      freeShippingThreshold: 30000,
      codEnabled: true,
      cardEnabled: true,
      easypaisaEnabled: true,
    },
    users,
    categories,
    products,
    customers,
    orders,
    payments,
    suppliers,
    videos,
    socialAccounts,
    socialPosts,
    aiHuntResults,
  };
}
