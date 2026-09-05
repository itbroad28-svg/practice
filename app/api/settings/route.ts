import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSettings, updateSettings } from "@/lib/db/repo";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;
  return NextResponse.json({ settings: getSettings() });
}

const schema = z.object({
  siteName: z.string().min(2).optional(),
  supportEmail: z.string().email().optional(),
  supportPhone: z.string().min(6).optional(),
  freeShippingThreshold: z.number().nonnegative().optional(),
  codEnabled: z.boolean().optional(),
  cardEnabled: z.boolean().optional(),
  easypaisaEnabled: z.boolean().optional(),
});

export async function PUT(request: NextRequest) {
  const { response } = await requireAdmin();
  if (response) return response;

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("Invalid settings payload.");
  const settings = updateSettings(parsed.data);
  return NextResponse.json({ settings });
}
