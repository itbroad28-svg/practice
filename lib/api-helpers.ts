import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user) return { user: null, response: jsonError("Unauthorized", 401) } as const;
  return { user, response: null } as const;
}
