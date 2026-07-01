import { NextResponse } from "next/server";
import { clearAdminSession, isValidAdminPassword, setAdminSession } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const body = (await request.json()) as { password?: string };
  if (!body.password || !isValidAdminPassword(body.password)) {
    return NextResponse.json({ ok: false, error: "Invalid password" }, { status: 401 });
  }

  await setAdminSession();
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await clearAdminSession();
  return NextResponse.json({ ok: true });
}
