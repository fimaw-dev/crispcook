import { createHash } from "crypto";
import { cookies } from "next/headers";

const cookieName = "cooktools-admin-session";

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "admin123";
}

function hashValue(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export function isValidAdminPassword(password: string) {
  return password === getAdminPassword();
}

export async function setAdminSession() {
  const store = await cookies();
  store.set(cookieName, hashValue(getAdminPassword()), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(cookieName);
}

export async function isAdminAuthenticated() {
  const store = await cookies();
  const session = store.get(cookieName)?.value;
  if (!session) return false;
  return session === hashValue(getAdminPassword());
}
