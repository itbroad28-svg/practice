import { cookies } from "next/headers";
import { getUserById } from "@/lib/db/repo";
import { SESSION_COOKIE, SESSION_MAX_AGE_SEC, createSessionToken, verifySessionToken } from "./token";

export { SESSION_COOKIE, verifySessionToken };

export async function getSessionUser() {
  const store = await cookies();
  const userId = verifySessionToken(store.get(SESSION_COOKIE)?.value);
  if (!userId) return null;
  const user = getUserById(userId);
  if (!user) return null;
  return user;
}

export async function setSessionCookie(userId: string) {
  const store = await cookies();
  store.set(SESSION_COOKIE, createSessionToken(userId), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SEC,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}
