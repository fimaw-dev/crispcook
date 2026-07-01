import { NextResponse } from "next/server";
import { getBlogData, getSiteSettings, saveBlogData, saveSiteSettings } from "@/lib/cms";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const [settings, blog] = await Promise.all([getSiteSettings(), getBlogData()]);
  return NextResponse.json({ ok: true, settings, blog });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    settings?: Awaited<ReturnType<typeof getSiteSettings>>;
    blog?: Awaited<ReturnType<typeof getBlogData>>;
  };

  const tasks: Promise<unknown>[] = [];
  if (body.settings) tasks.push(saveSiteSettings(body.settings));
  if (body.blog) tasks.push(saveBlogData(body.blog));
  await Promise.all(tasks);

  return NextResponse.json({ ok: true });
}
