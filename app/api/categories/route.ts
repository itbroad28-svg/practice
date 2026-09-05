import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createCategory, listCategories, productCountByCategory } from "@/lib/db/repo";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function GET() {
  const categories = listCategories().map((c) => ({ ...c, productCount: productCountByCategory(c.id) }));
  return NextResponse.json({ categories });
}

const schema = z.object({ name: z.string().min(2), icon: z.string().min(1) });

export async function POST(request: NextRequest) {
  const { response } = await requireAdmin();
  if (response) return response;

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("Invalid category data.");
  const category = createCategory(parsed.data);
  return NextResponse.json({ category }, { status: 201 });
}
