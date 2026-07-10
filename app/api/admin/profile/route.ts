import { NextResponse } from "next/server";
import { isAdminAuthenticated, getAdminCredentials, saveAdminCredentials, hashValue, setAdminSession } from "@/lib/admin-auth";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const creds = await getAdminCredentials();
  return NextResponse.json({ 
    ok: true, 
    data: { 
      username: creds.username, 
      email: creds.email 
    } 
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { 
      username: string; 
      email: string; 
      currentPassword?: string; 
      newPassword?: string; 
    };

    if (!body.username || !body.email) {
      return NextResponse.json({ ok: false, error: "Username and email are required" }, { status: 400 });
    }

    const creds = await getAdminCredentials();

    // Verify current password if trying to change credentials
    if (!body.currentPassword || hashValue(body.currentPassword) !== creds.passwordHash) {
      return NextResponse.json({ ok: false, error: "Invalid current password" }, { status: 400 });
    }

    const updatedCreds = {
      username: body.username.trim(),
      email: body.email.trim(),
      passwordHash: creds.passwordHash
    };

    if (body.newPassword && body.newPassword.trim().length > 0) {
      if (body.newPassword.trim().length < 6) {
        return NextResponse.json({ ok: false, error: "New password must be at least 6 characters long" }, { status: 400 });
      }
      updatedCreds.passwordHash = hashValue(body.newPassword.trim());
    }

    await saveAdminCredentials(updatedCreds);
    await setAdminSession();
    return NextResponse.json({ ok: true, message: "Profile updated successfully" });

  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}