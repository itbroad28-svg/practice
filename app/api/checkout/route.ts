import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createOrderFromCheckout } from "@/lib/db/repo";
import { jsonError } from "@/lib/api-helpers";

const schema = z.object({
  address: z.object({
    fullName: z.string().min(2),
    phone: z.string().min(6),
    email: z.string().email(),
    address: z.string().min(4),
    city: z.string().min(2),
    postalCode: z.string().min(2),
    country: z.string().min(2),
  }),
  items: z.array(z.object({ productId: z.string(), qty: z.number().int().positive() })).min(1),
  paymentMethod: z.enum(["cod", "card", "easypaisa"]),
  discountCode: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError(parsed.error.issues[0]?.message ?? "Invalid checkout payload.");

  try {
    const order = createOrderFromCheckout(parsed.data);
    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Checkout failed.", 400);
  }
}
