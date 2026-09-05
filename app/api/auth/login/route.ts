import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getUserByEmail } from "@/lib/db/repo";
import { setSessionCookie } from "@/lib/auth/session";
import { jsonError } from "@/lib/api-helpers";

const schema = z.object({ email: z.string().email(), password: z.string().min(1) });

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return jsonError("Invalid email or password.");

  const user = getUserByEmail(parsed.data.email);
  if (!user) return jsonError("Invalid email or password.", 401);

  const valid = bcrypt.compareSync(parsed.data.password, user.passwordHash);
  if (!valid) return jsonError("Invalid email or password.", 401);

  await setSessionCookie(user.id);
  return NextResponse.json({ id: user.id, name: user.name, email: user.email, role: user.role });
}
