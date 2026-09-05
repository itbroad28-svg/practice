import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createSupplier, listSuppliers } from "@/lib/db/repo";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;
  return NextResponse.json({ suppliers: listSuppliers() });
}

const schema = z.object({
  name: z.string().min(2),
  markazName: z.string().min(2),
  contactPerson: z.string().min(2),
  phone: z.string().min(6),
  email: z.string().email(),
  city: z.string().min(2),
  rating: z.number().min(0).max(5).default(4),
});

export async function POST(request: NextRequest) {
  const { response } = await requireAdmin();
  if (response) return response;

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("Invalid supplier data.");
  const supplier = createSupplier(parsed.data);
  return NextResponse.json({ supplier }, { status: 201 });
}
