import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getBlogData, saveBlogData } from "@/lib/cms";

export async function GET(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const blogData = await getBlogData();
    return NextResponse.json({ ok: true, data: blogData.posts });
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
    const { title, slug, excerpt, content, category, tags, published, publishedAt, author, seoTitle, seoDescription, seoKeywords } = body;

    if (!title || !slug || !content) {
      return NextResponse.json({ ok: false, error: "Title, slug, and content are required" }, { status: 400 });
    }

    const blogData = await getBlogData();
    const newPost = {
      id: slug,
      slug,
      title,
      excerpt: excerpt || "",
      content,
      category: category || "guides",
      tags: tags || [],
      published: published || false,
      publishedAt: publishedAt || new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
      author: author || "CookTools Editorial Team",
      seoTitle: seoTitle || title,
      seoDescription: seoDescription || excerpt || "",
      seoKeywords: seoKeywords || [],
    };

    blogData.posts.push(newPost);
    await saveBlogData(blogData);

    return NextResponse.json({ ok: true, data: newPost }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ ok: false, error: "Post ID is required" }, { status: 400 });
    }

    const blogData = await getBlogData();
    const index = blogData.posts.findIndex((p) => p.id === id);
    if (index === -1) {
      return NextResponse.json({ ok: false, error: "Post not found" }, { status: 404 });
    }

    blogData.posts[index] = { ...blogData.posts[index], ...updates };
    await saveBlogData(blogData);

    return NextResponse.json({ ok: true, data: blogData.posts[index] });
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
      return NextResponse.json({ ok: false, error: "Post ID is required" }, { status: 400 });
    }

    const blogData = await getBlogData();
    const initialLength = blogData.posts.length;
    blogData.posts = blogData.posts.filter((p) => p.id !== id);

    if (blogData.posts.length === initialLength) {
      return NextResponse.json({ ok: false, error: "Post not found" }, { status: 404 });
    }

    await saveBlogData(blogData);
    return NextResponse.json({ ok: true, data: { id } });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}