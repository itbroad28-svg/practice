import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createProduct, listProducts } from "@/lib/db/repo";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const products = listProducts({
    categoryId: searchParams.get("category") || undefined,
    status: searchParams.get("status") || undefined,
    search: searchParams.get("q") || undefined,
    inStockOnly: searchParams.get("inStock") === "1",
  });
  return NextResponse.json({ products });
}

const specSchema = z.object({ label: z.string(), value: z.string() });

const productSchema = z.object({
  name: z.string().min(2),
  categoryId: z.string().min(1),
  price: z.number().nonnegative(),
  compareAtPrice: z.number().nonnegative().optional(),
  costPrice: z.number().nonnegative(),
  stock: z.number().int().nonnegative(),
  images: z.array(z.string()).min(1).optional(),
  colorway: z.string().default(""),
  description: z.string().default(""),
  specs: z.array(specSchema).default([]),
  status: z.enum(["active", "draft", "archived", "out_of_stock"]).default("active"),
  supplierId: z.string().min(1),
  tags: z.array(z.string()).default([]),
});

export async function POST(request: NextRequest) {
  const { response } = await requireAdmin();
  if (response) return response;

  const body = await request.json().catch(() => null);
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) return jsonError(parsed.error.issues[0]?.message ?? "Invalid product data.");

  const images = parsed.data.images?.length ? parsed.data.images : [parsed.data.name];
  const product = createProduct({ ...parsed.data, images });
  return NextResponse.json({ product }, { status: 201 });
}
