import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSiteSettings, saveSiteSettings } from "@/lib/cms";
import { promises as fs } from "fs";
import * as path from "path";

export async function GET(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const settings = await getSiteSettings();
    return NextResponse.json({ ok: true, data: settings.ads });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const settings = await getSiteSettings();
    
    // Update ads configuration
    const updatedAds = { ...settings.ads, ...body };
    const updatedSettings = { ...settings, ads: updatedAds };
    
    await saveSiteSettings(updatedSettings);
    
    // Update public/ads.txt if publisherId is provided
    if (body.publisherId) {
      const adsTxtPath = path.join(process.cwd(), "public", "ads.txt");
      const adsTxtContent = `google.com, ${body.publisherId}, DIRECT, f08c47fec0942fa0`;
      await fs.writeFile(adsTxtPath, adsTxtContent, "utf8");
    }
    
    return NextResponse.json({ ok: true, data: updatedAds });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}