import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getDb, persist } from "@/lib/db/store";
import { requireAdmin, jsonError } from "@/lib/api-helpers";

const schema = z.object({ currentPassword: z.string().min(1), newPassword: z.string().min(6) });

export async function PUT(request: NextRequest) {
  const { user, response } = await requireAdmin();
  if (response) return response;

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("New password must be at least 6 characters.");

  const valid = bcrypt.compareSync(parsed.data.currentPassword, user.passwordHash);
  if (!valid) return jsonError("Current password is incorrect.", 401);

  const db = getDb();
  const record = db.users.find((u) => u.id === user.id)!;
  record.passwordHash = bcrypt.hashSync(parsed.data.newPassword, 10);
  persist();

  return NextResponse.json({ ok: true });
}
