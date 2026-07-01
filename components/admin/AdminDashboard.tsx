"use client";

import { useState, useEffect, useCallback } from "react";
import type { BlogData, BlogCategory, BlogPost, SiteSettings } from "@/lib/cms";

interface Props { initialSettings: SiteSettings; initialBlog: BlogData; }

type Change<T> = (next: T) => void;

export function AdminDashboard({ initialSettings, initialBlog }: Props) {
  const [settings, setSettings] = useState(initialSettings);
  const [blog, setBlog] = useState(initialBlog);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const showStatus = useCallback((type: "success" | "error", message: string) => {
    setStatus({ type, message });
    setTimeout(() => setStatus(null), 4000);
  }, []);

  async function saveAll() {
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings, blog }),
        cache: "no-store",
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (data.ok) {
        showStatus("success", "Saved successfully.");
      } else {
        showStatus("error", data.error || "Save failed.");
      }
    } catch {
      showStatus("error", "Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE", cache: "no-store" });
    window.location.href = "/admin";
  }

  if (!mounted) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Toast */}
      {status && (
        <div
          className={`fixed top-6 left-1/2 z-50 -translate-x-1/2 rounded-xl px-5 py-3 text-sm font-medium shadow-lg ${
            status.type === "success"
              ? "bg-brand-600 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          {status.message}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={saveAll}
          disabled={saving}
          className="rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save changes"}
        </button>
        <button
          type="button"
          onClick={logout}
          className="rounded-xl border border-ink-200 px-5 py-3 text-sm font-semibold text-ink-700 transition hover:bg-ink-50"
        >
          Logout
        </button>
      </div>

      <Panel title="Site settings">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Site name" value={settings.siteName} onChange={(v) => setSettings({ ...settings, siteName: v })} required />
          <Field label="Tagline" value={settings.tagline} onChange={(v) => setSettings({ ...settings, tagline: v })} />
          <Field label="Logo text" value={settings.logoText} onChange={(v) => setSettings({ ...settings, logoText: v })} />
          <Field label="Logo URL" value={settings.logoUrl} onChange={(v) => setSettings({ ...settings, logoUrl: v })} placeholder="https://..." />
          <Field label="Favicon URL" value={settings.faviconUrl} onChange={(v) => setSettings({ ...settings, faviconUrl: v })} placeholder="/favicon.ico" />
          <Field label="Site URL" value={settings.siteUrl} onChange={(v) => setSettings({ ...settings, siteUrl: v })} placeholder="https://..." required />
          <Field label="Email" value={settings.email} onChange={(v) => setSettings({ ...settings, email: v })} type="email" />
          <Field label="Author" value={settings.author} onChange={(v) => setSettings({ ...settings, author: v })} />
          <Field label="Locale" value={settings.locale} onChange={(v) => setSettings({ ...settings, locale: v })} placeholder="en_US" />
          <Field label="Theme color" value={settings.themeColor} onChange={(v) => setSettings({ ...settings, themeColor: v })} placeholder="#059669" />
          <Field label="Twitter handle" value={settings.twitterHandle} onChange={(v) => setSettings({ ...settings, twitterHandle: v })} placeholder="@cooktools" />
          <Field label="Google site verification" value={settings.googleSiteVerification} onChange={(v) => setSettings({ ...settings, googleSiteVerification: v })} placeholder="Google Search Console code" />
          <TextArea label="Description" value={settings.description} onChange={(v) => setSettings({ ...settings, description: v })} />
          <TextArea label="Keywords (comma-separated)" value={settings.keywords.join(", ")} onChange={(v) => setSettings({ ...settings, keywords: splitList(v) })} />
        </div>

        {/* Social links */}
        <div className="mt-6">
          <h3 className="mb-3 text-base font-semibold text-ink-800">Social links</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Field label="Twitter URL" value={settings.social.twitter} onChange={(v) => setSettings({ ...settings, social: { ...settings.social, twitter: v } })} placeholder="https://twitter.com/..." />
            <Field label="Pinterest URL" value={settings.social.pinterest} onChange={(v) => setSettings({ ...settings, social: { ...settings.social, pinterest: v } })} placeholder="https://pinterest.com/..." />
            <Field label="Facebook URL" value={settings.social.facebook} onChange={(v) => setSettings({ ...settings, social: { ...settings.social, facebook: v } })} placeholder="https://facebook.com/..." />
          </div>
        </div>
      </Panel>

      <Panel title="Advertisements">
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(settings.ads).map(([key, value]) => (
            <Field
              key={key}
              label={adLabel(key)}
              value={value}
              onChange={(v) => setSettings({ ...settings, ads: { ...settings.ads, [key]: v } })}
              placeholder={key === "publisherId" ? "ca-pub-..." : "Ad slot ID"}
            />
          ))}
        </div>
      </Panel>

      <Panel title="Blog categories">
        <button
          type="button"
          onClick={() => setBlog({ ...blog, categories: [...blog.categories, emptyCategory()] })}
          className="mb-4 rounded-xl bg-ink-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink-800"
        >
          Add category
        </button>
        {blog.categories.length === 0 ? (
          <p className="text-sm text-ink-500">No categories yet. Click above to add one.</p>
        ) : (
          <div className="space-y-4">
            {blog.categories.map((c, i) => (
              <CategoryEditor key={`${c.id}-${i}`} category={c} onChange={(n) => setBlog({ ...blog, categories: replaceAt(blog.categories, i, n) })} onDelete={blog.categories.length > 1 ? () => setBlog({ ...blog, categories: blog.categories.filter((_, idx) => idx !== i) }) : undefined} />
            ))}
          </div>
        )}
      </Panel>

      <Panel title="Blog posts">
        <button
          type="button"
          onClick={() => setBlog({ ...blog, posts: [...blog.posts, emptyPost(settings.author)] })}
          className="mb-4 rounded-xl bg-ink-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink-800"
        >
          Add post
        </button>
        {blog.posts.length === 0 ? (
          <p className="text-sm text-ink-500">No posts yet. Click above to add one.</p>
        ) : (
          <div className="space-y-6">
            {blog.posts.map((p, i) => (
              <PostEditor key={`${p.id}-${i}`} post={p} onChange={(n) => setBlog({ ...blog, posts: replaceAt(blog.posts, i, n) })} onDelete={() => setBlog({ ...blog, posts: blog.posts.filter((_, idx) => idx !== i) })} />
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}

function Panel({ title, children, description }: { title: string; children: React.ReactNode; description?: string }) {
  return (
    <section className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-ink-900">{title}</h2>
        {description && <p className="mt-1 text-sm text-ink-500">{description}</p>}
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: Change<string>;
  required?: boolean;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block text-sm font-medium text-ink-700">
      {label}
      {required && <span className="ml-1 text-red-500">*</span>}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-xl border border-ink-200 px-3 py-2.5 text-sm transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: Change<string>;
}) {
  return (
    <label className="block text-sm font-medium text-ink-700">
      {label}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={5}
        className="mt-2 w-full rounded-xl border border-ink-200 px-3 py-2.5 text-sm transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
      />
    </label>
  );
}

function CategoryEditor({
  category,
  onChange,
  onDelete,
}: {
  category: BlogCategory;
  onChange: Change<BlogCategory>;
  onDelete?: () => void;
}) {
  return (
    <div className="grid gap-3 rounded-xl border border-ink-100 p-4 md:grid-cols-3">
      <Field label="Name" value={category.name} onChange={(v) => onChange({ ...category, name: v })} required />
      <Field label="Slug" value={category.slug} onChange={(v) => onChange({ ...category, id: v, slug: v })} required />
      <TextArea label="Description" value={category.description} onChange={(v) => onChange({ ...category, description: v })} />
      {onDelete && (
        <div className="md:col-span-3 flex justify-end">
          <button
            type="button"
            onClick={onDelete}
            className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
          >
            Delete category
          </button>
        </div>
      )}
    </div>
  );
}

function PostEditor({
  post,
  onChange,
  onDelete,
}: {
  post: BlogPost;
  onChange: Change<BlogPost>;
  onDelete?: () => void;
}) {
  return (
    <div className="space-y-4 rounded-xl border border-ink-100 p-4">
      <div className="grid gap-3 md:grid-cols-2">
        <Field label="Title" value={post.title} onChange={(v) => onChange({ ...post, title: v })} required />
        <Field label="Slug" value={post.slug} onChange={(v) => onChange({ ...post, id: v, slug: v })} required />
        <Field label="Category slug" value={post.category} onChange={(v) => onChange({ ...post, category: v })} required />
        <Field label="Author" value={post.author} onChange={(v) => onChange({ ...post, author: v })} required />
        <Field label="Published date" value={post.publishedAt} onChange={(v) => onChange({ ...post, publishedAt: v })} type="date" />
        <Field label="Updated date" value={post.updatedAt} onChange={(v) => onChange({ ...post, updatedAt: v })} type="date" />
      </div>
      <label className="flex items-center gap-2 text-sm font-medium text-ink-700">
        <input
          type="checkbox"
          checked={post.published}
          onChange={(e) => onChange({ ...post, published: e.target.checked })}
          className="h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500"
        />
        Published
      </label>
      <TextArea label="Excerpt" value={post.excerpt} onChange={(v) => onChange({ ...post, excerpt: v })} />
      <TextArea label="Content markdown" value={post.content} onChange={(v) => onChange({ ...post, content: v })} />
      <div className="grid gap-3 md:grid-cols-2">
        <Field label="SEO title" value={post.seoTitle} onChange={(v) => onChange({ ...post, seoTitle: v })} />
        <Field label="Tags (comma-separated)" value={post.tags.join(", ")} onChange={(v) => onChange({ ...post, tags: splitList(v) })} />
        <TextArea label="SEO description" value={post.seoDescription} onChange={(v) => onChange({ ...post, seoDescription: v })} />
        <TextArea label="SEO keywords (comma-separated)" value={post.seoKeywords.join(", ")} onChange={(v) => onChange({ ...post, seoKeywords: splitList(v) })} />
      </div>
      {onDelete && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onDelete}
            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            Delete post
          </button>
        </div>
      )}
    </div>
  );
}

function splitList(value: string) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

function replaceAt<T>(items: T[], index: number, next: T) {
  return items.map((item, i) => (i === index ? next : item));
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function emptyCategory(): BlogCategory {
  return {
    id: `new-category-${Date.now()}`,
    name: "New Category",
    slug: "new-category",
    description: "Describe this blog category.",
  };
}

function emptyPost(author: string): BlogPost {
  const date = today();
  return {
    id: `new-post-${Date.now()}`,
    slug: "new-post",
    title: "New Blog Post",
    excerpt: "Short summary for this post.",
    content: "## Heading\n\nWrite the article here.",
    category: "guides",
    tags: [],
    published: false,
    publishedAt: date,
    updatedAt: date,
    author,
    seoTitle: "",
    seoDescription: "",
    seoKeywords: [],
  };
}

function adLabel(key: string) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase())
    .replace("Publisher Id", "Publisher ID");
}
