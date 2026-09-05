import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createVideoJob, getProduct, listVideos } from "@/lib/db/repo";
import { generateScript } from "@/lib/ai/script";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;
  return NextResponse.json({ videos: listVideos() });
}

const schema = z.object({ productId: z.string().min(1) });

export async function POST(request: NextRequest) {
  const { response } = await requireAdmin();
  if (response) return response;

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("productId is required.");

  const product = getProduct(parsed.data.productId);
  if (!product) return jsonError("Product not found.", 404);

  const script = await generateScript(product);
  const video = createVideoJob({
    productId: product.id,
    productName: product.name,
    productImage: product.images[0],
    stage: "script",
    progress: 15,
    script,
  });

  return NextResponse.json({ video }, { status: 201 });
}
