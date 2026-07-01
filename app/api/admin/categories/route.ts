import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getBlogData, saveBlogData } from "@/lib/cms";

export async function GET(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const blogData = await getBlogData();
    return NextResponse.json({ ok: true, data: blogData.categories });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { name, slug, description } = await request.json();
    if (!name || !slug) {
      return NextResponse.json({ ok: false, error: "Name and slug are required" }, { status: 400 });
    }

    const blogData = await getBlogData();
    const newCategory = { id: slug, name, slug, description: description || "" };
    blogData.categories.push(newCategory);
    await saveBlogData(blogData);

    return NextResponse.json({ ok: true, data: newCategory }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, name, slug, description } = await request.json();
    if (!id) {
      return NextResponse.json({ ok: false, error: "Category ID is required" }, { status: 400 });
    }

    const blogData = await getBlogData();
    const index = blogData.categories.findIndex((c) => c.id === id);
    if (index === -1) {
      return NextResponse.json({ ok: false, error: "Category not found" }, { status: 404 });
    }

    blogData.categories[index] = { ...blogData.categories[index], name, slug, description };
    await saveBlogData(blogData);

    return NextResponse.json({ ok: true, data: blogData.categories[index] });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ ok: false, error: "Category ID is required" }, { status: 400 });
    }

    const blogData = await getBlogData();
    const initialLength = blogData.categories.length;
    blogData.categories = blogData.categories.filter((c) => c.id !== id);

    if (blogData.categories.length === initialLength) {
      return NextResponse.json({ ok: false, error: "Category not found" }, { status: 404 });
    }

    await saveBlogData(blogData);
    return NextResponse.json({ ok: true, data: { id } });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}