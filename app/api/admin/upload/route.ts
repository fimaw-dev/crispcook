import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { promises as fs } from "fs";
import * as path from "path";
import { generateId, getTimestamp, createUploadRecord, validateUploadFile, ensureUploadsDir } from "@/lib/cms";

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ ok: false, error: "No file provided" }, { status: 400 });
    }

    // Validate file
    const validation = validateUploadFile(file.name, file.type, 10 * 1024 * 1024); // 10MB max
    if (!validation.valid) {
      return NextResponse.json({ ok: false, error: validation.error }, { status: 400 });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const originalName = file.name;
    const ext = path.extname(originalName);
    const filename = `${timestamp}-${Math.random().toString(36).slice(2)}${ext}`;
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    
    // Ensure uploads directory exists
    await ensureUploadsDir();
    
    // Save file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filePath = path.join(uploadsDir, filename);
    await fs.writeFile(filePath, buffer);

    // Create upload record
    const uploadRecord = {
      id: generateId(),
      filename,
      originalName,
      mimeType: file.type,
      size: file.size,
      url: `/uploads/${filename}`,
      path: `uploads/${filename}`,
      uploadedBy: "admin",
      createdAt: getTimestamp(),
    };

    await createUploadRecord(uploadRecord);

    return NextResponse.json({ 
      ok: true, 
      data: {
        id: uploadRecord.id,
        filename: uploadRecord.filename,
        originalName: uploadRecord.originalName,
        mimeType: uploadRecord.mimeType,
        size: uploadRecord.size,
        url: uploadRecord.url,
        path: uploadRecord.path,
        uploadedBy: uploadRecord.uploadedBy,
        createdAt: uploadRecord.createdAt,
      }
    }, { status: 201 });

  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}