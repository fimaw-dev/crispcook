import { NextResponse } from "next/server";
import { getBlogData, getSiteSettings, saveBlogData, saveSiteSettings, getPagesData, savePagesData } from "@/lib/cms";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const [settings, blog, pages] = await Promise.all([getSiteSettings(), getBlogData(), getPagesData()]);
  return NextResponse.json({ ok: true, settings, blog, pages });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    settings?: Awaited<ReturnType<typeof getSiteSettings>>;
    blog?: Awaited<ReturnType<typeof getBlogData>>;
    pages?: Awaited<ReturnType<typeof getPagesData>>;
  };

  const tasks: Promise<unknown>[] = [];
  if (body.settings) tasks.push(saveSiteSettings(body.settings));
  if (body.blog) tasks.push(saveBlogData(body.blog));
  if (body.pages) tasks.push(savePagesData(body.pages));
  await Promise.all(tasks);

  return NextResponse.json({ ok: true });
}
