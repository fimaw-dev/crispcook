import { NextResponse } from "next/server";
import { clearAdminSession, isValidAdminLogin, setAdminSession } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const body = (await request.json()) as { username?: string; password?: string };
  if (!body.password || !(await isValidAdminLogin(body.password, body.username))) {
    return NextResponse.json({ ok: false, error: "Invalid username or password" }, { status: 401 });
  }

  await setAdminSession();
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await clearAdminSession();
  return NextResponse.json({ ok: true });
}
