import { createHash } from "crypto";
import { cookies } from "next/headers";
import { promises as fs, readFileSync } from "fs";
import * as path from "path";

const cookieName = "cooktools-admin-session";
const adminPath = path.join(process.cwd(), "content", "admin.json");

export interface AdminCredentials {
  username: string;
  email: string;
  passwordHash: string;
}

// Synchronous fallback for layout/non-async usages if needed, but we'll prioritize async
function getAdminCredentialsSync(): AdminCredentials {
  try {
    const fs = require("fs");
    if (!fs.existsSync(adminPath)) {
      const defaultPath = path.join(process.cwd(), "content-default", "admin.json");
      if (fs.existsSync(defaultPath)) {
        fs.mkdirSync(path.dirname(adminPath), { recursive: true });
        fs.copyFileSync(defaultPath, adminPath);
      }
    }
    const data = readFileSync(adminPath, "utf-8");
    return JSON.parse(data) as AdminCredentials;
  } catch {
    return {
      username: "admin",
      email: "hello@crispcook.com",
      passwordHash: hashValue(process.env.ADMIN_PASSWORD || "admin123"),
    };
  }
}

export async function getAdminCredentials(): Promise<AdminCredentials> {
  try {
    const exists = await fs.access(adminPath).then(() => true).catch(() => false);
    if (!exists) {
      const defaultPath = path.join(process.cwd(), "content-default", "admin.json");
      const defaultExists = await fs.access(defaultPath).then(() => true).catch(() => false);
      if (defaultExists) {
        await fs.mkdir(path.dirname(adminPath), { recursive: true });
        await fs.copyFile(defaultPath, adminPath);
      }
    }
    const data = await fs.readFile(adminPath, "utf-8");
    return JSON.parse(data) as AdminCredentials;
  } catch {
    return {
      username: "admin",
      email: "hello@crispcook.com",
      passwordHash: hashValue(process.env.ADMIN_PASSWORD || "admin123"),
    };
  }
}

export async function saveAdminCredentials(creds: AdminCredentials): Promise<void> {
  await fs.mkdir(path.dirname(adminPath), { recursive: true });
  await fs.writeFile(adminPath, JSON.stringify(creds, null, 2), "utf-8");
}

export function hashValue(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export async function isValidAdminLogin(password: string, handle?: string) {
  const creds = await getAdminCredentials();
  
  if (handle) {
    const isEmailFormat = handle.includes("@");
    const targetValue = isEmailFormat ? creds.email : creds.username;
    
    if (handle.trim().toLowerCase() !== targetValue.trim().toLowerCase()) {
      return false;
    }
  }

  const hashed = hashValue(password);
  return hashed === creds.passwordHash;
}

export async function setAdminSession() {
  const creds = await getAdminCredentials();
  const store = await cookies();
  store.set(cookieName, hashValue(creds.username + ":" + creds.passwordHash), {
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
  const creds = await getAdminCredentials();
  return session === hashValue(creds.username + ":" + creds.passwordHash);
}

