"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { BlogData, BlogCategory, BlogPost, SiteSettings, StaticPage } from "@/lib/cms";

interface Props {
  initialSettings: SiteSettings;
  initialBlog: BlogData;
  initialPages: Record<string, StaticPage>;
}

type Tab = "settings" | "branding" | "pages" | "ads" | "categories" | "posts" | "profile";

export function AdminDashboard({ initialSettings, initialBlog, initialPages }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("settings");
  const [settings, setSettings] = useState(initialSettings);
  const [blog, setBlog] = useState(initialBlog);
  const [pages, setPages] = useState(initialPages);
  
  // Profile settings state
  const [profile, setProfile] = useState({ username: "admin", email: "hello@crispcook.com" });
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profileStatus, setProfileStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Pagination & Filtering for Posts
  const [postSearch, setPostSearch] = useState("");
  const [postCategoryFilter, setPostCategoryFilter] = useState("");
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  
  // Selected Static Page
  const [selectedPageKey, setSelectedPageKey] = useState<string>("about");

  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingFavicon, setUploadingFavicon] = useState(false);
  const [mounted, setMounted] = useState(false);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const faviconInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    // Fetch profile info on mount
    fetch("/api/admin/profile")
      .then(res => res.json())
      .then((data: any) => {
        if (data.ok && data.data) {
          setProfile({ username: data.data.username, email: data.data.email });
        }
      })
      .catch(() => {});
  }, []);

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
        body: JSON.stringify({ settings, blog, pages }),
        cache: "no-store",
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (data.ok) {
        showStatus("success", "All changes saved successfully.");
      } else {
        showStatus("error", data.error || "Save failed.");
      }
    } catch {
      showStatus("error", "Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function updateProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileStatus(null);

    if (newPassword && newPassword !== confirmPassword) {
      setProfileStatus({ type: "error", message: "New passwords do not match" });
      return;
    }

    try {
      const res = await fetch("/api/admin/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: profile.username,
          email: profile.email,
          currentPassword,
          newPassword: newPassword || undefined
        })
      });
      const data = await res.json();
      if (data.ok) {
        setProfileStatus({ type: "success", message: "Admin profile updated successfully." });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setProfileStatus({ type: "error", message: data.error || "Failed to update profile." });
      }
    } catch {
      setProfileStatus({ type: "error", message: "Network error. Please try again." });
    }
  }

  async function handleFileUpload(file: File, target: "logo" | "favicon") {
    if (target === "logo") setUploadingLogo(true);
    else setUploadingFavicon(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      if (data.ok && data.data) {
        if (target === "logo") {
          setSettings(prev => ({ ...prev, logoUrl: data.data.url }));
          showStatus("success", "Logo uploaded successfully.");
        } else {
          setSettings(prev => ({ ...prev, faviconUrl: data.data.url }));
          showStatus("success", "Favicon uploaded successfully.");
        }
      } else {
        showStatus("error", data.error || "Upload failed.");
      }
    } catch {
      showStatus("error", "Network error during upload.");
    } finally {
      setUploadingLogo(false);
      setUploadingFavicon(false);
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

  const filteredPosts = blog.posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(postSearch.toLowerCase()) || 
                          post.slug.toLowerCase().includes(postSearch.toLowerCase());
    const matchesCategory = !postCategoryFilter || post.category === postCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      {/* Toast Notification */}
      {status && (
        <div
          className={`fixed top-6 left-1/2 z-50 -translate-x-1/2 rounded-xl px-5 py-3 text-sm font-medium shadow-lg transition-all ${
            status.type === "success" ? "bg-emerald-600 text-white" : "bg-red-600 text-white"
          }`}
        >
          {status.message}
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full shrink-0 lg:w-64">
        <nav className="flex flex-row flex-wrap gap-1 rounded-2xl border border-ink-150 bg-white p-2 shadow-sm lg:flex-col">
          {[
            { id: "settings", label: "⚙️ Site Settings" },
            { id: "branding", label: "🎨 Logo & Branding" },
            { id: "pages", label: "📄 Pages Manager" },
            { id: "ads", label: "💰 Adsense & Ads" },
            { id: "categories", label: "📁 Categories" },
            { id: "posts", label: "📝 Blog Articles" },
            { id: "profile", label: "🔑 Admin Account" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id as Tab);
                setEditingPostId(null);
              }}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-brand-50 text-brand-700 font-semibold"
                  : "text-ink-600 hover:bg-ink-50"
              } w-[48%] sm:w-[31%] lg:w-full`}
            >
              {tab.label}
            </button>
          ))}
          <div className="my-2 hidden border-t border-ink-100 lg:block" />
          <button
            type="button"
            onClick={saveAll}
            disabled={saving}
            className="w-[48%] sm:w-[31%] lg:w-full rounded-xl bg-brand-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-700 disabled:opacity-60"
          >
            {saving ? "Saving..." : "💾 Save Changes"}
          </button>
          <button
            type="button"
            onClick={logout}
            className="w-[48%] sm:w-[31%] lg:w-full rounded-xl border border-ink-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            🚪 Logout
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 space-y-6">
        {/* --- SITE SETTINGS --- */}
        {activeTab === "settings" && (
          <Panel title="Site Settings" description="Configure basic settings, meta titles, descriptions, and keywords.">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Site Name" value={settings.siteName} onChange={(v) => setSettings({ ...settings, siteName: v })} required />
              <Field label="Tagline" value={settings.tagline} onChange={(v) => setSettings({ ...settings, tagline: v })} required />
              <Field label="Logo Text Icon" value={settings.logoText} onChange={(v) => setSettings({ ...settings, logoText: v })} />
              <Field label="Site Canonical URL" value={settings.siteUrl} onChange={(v) => setSettings({ ...settings, siteUrl: v })} placeholder="https://crispcook.com" required />
              <Field label="Contact Email" value={settings.email} onChange={(v) => setSettings({ ...settings, email: v })} type="email" />
              <Field label="Author Name" value={settings.author} onChange={(v) => setSettings({ ...settings, author: v })} />
              <Field label="Locale" value={settings.locale} onChange={(v) => setSettings({ ...settings, locale: v })} placeholder="en_US" />
              <Field label="Theme HEX Color" value={settings.themeColor} onChange={(v) => setSettings({ ...settings, themeColor: v })} placeholder="#059669" />
              <Field label="Twitter Username" value={settings.twitterHandle} onChange={(v) => setSettings({ ...settings, twitterHandle: v })} placeholder="@crispcook" />
              <Field label="Google Site Verification ID" value={settings.googleSiteVerification} onChange={(v) => setSettings({ ...settings, googleSiteVerification: v })} placeholder="Google console tag" />
              <div className="md:col-span-2">
                <TextArea label="SEO Site Meta Description" value={settings.description} onChange={(v) => setSettings({ ...settings, description: v })} />
              </div>
              <div className="md:col-span-2">
                <TextArea label="Site Keywords (comma-separated)" value={settings.keywords.join(", ")} onChange={(v) => setSettings({ ...settings, keywords: splitList(v) })} />
              </div>
            </div>

            <div className="mt-8 border-t border-ink-100 pt-6">
              <h3 className="text-lg font-bold text-ink-900 mb-4">Social Media Links</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <Field label="Twitter URL" value={settings.social.twitter} onChange={(v) => setSettings({ ...settings, social: { ...settings.social, twitter: v } })} placeholder="https://twitter.com/..." />
                <Field label="Pinterest URL" value={settings.social.pinterest} onChange={(v) => setSettings({ ...settings, social: { ...settings.social, pinterest: v } })} placeholder="https://pinterest.com/..." />
                <Field label="Facebook URL" value={settings.social.facebook} onChange={(v) => setSettings({ ...settings, social: { ...settings.social, facebook: v } })} placeholder="https://facebook.com/..." />
              </div>
            </div>
          </Panel>
        )}

        {/* --- BRANDING & IMAGES --- */}
        {activeTab === "branding" && (
          <Panel title="Logo & Favicon Manager" description="Upload or link branding resources for the site header, footer, and web tabs.">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Logo Section */}
              <div className="rounded-2xl border border-ink-150 p-6 bg-ink-25 space-y-4">
                <h3 className="text-md font-bold text-ink-800">Website Logo</h3>
                {settings.logoUrl ? (
                  <div className="flex h-24 items-center justify-center rounded-xl bg-white border border-ink-200 p-4">
                    <img src={settings.logoUrl} alt="Logo preview" className="max-h-full object-contain" />
                  </div>
                ) : (
                  <div className="flex h-24 items-center justify-center rounded-xl border border-dashed border-ink-300 text-xs text-ink-500">
                    No logo image uploaded (Header will fall back to text logo)
                  </div>
                )}
                <Field label="Logo Image URL" value={settings.logoUrl} onChange={(v) => setSettings({ ...settings, logoUrl: v })} placeholder="https://..." />
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    ref={logoInputRef}
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], "logo")}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={uploadingLogo}
                    onClick={() => logoInputRef.current?.click()}
                    className="flex-1 rounded-xl bg-ink-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-800 disabled:opacity-60"
                  >
                    {uploadingLogo ? "Uploading logo..." : "📤 Upload New Logo"}
                  </button>
                  {settings.logoUrl && (
                    <button
                      type="button"
                      onClick={() => setSettings({ ...settings, logoUrl: "" })}
                      className="rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>

              {/* Favicon Section */}
              <div className="rounded-2xl border border-ink-150 p-6 bg-ink-25 space-y-4">
                <h3 className="text-md font-bold text-ink-800">Website Favicon (.ico / .png)</h3>
                {settings.faviconUrl ? (
                  <div className="flex h-24 items-center justify-center rounded-xl bg-white border border-ink-200 p-4">
                    <img src={settings.faviconUrl} alt="Favicon preview" className="h-10 w-10 object-contain" />
                  </div>
                ) : (
                  <div className="flex h-24 items-center justify-center rounded-xl border border-dashed border-ink-300 text-xs text-ink-500">
                    No custom favicon uploaded (Default /favicon.ico is used)
                  </div>
                )}
                <Field label="Favicon URL" value={settings.faviconUrl} onChange={(v) => setSettings({ ...settings, faviconUrl: v })} placeholder="/favicon.ico" />
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    ref={faviconInputRef}
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], "favicon")}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={uploadingFavicon}
                    onClick={() => faviconInputRef.current?.click()}
                    className="flex-1 rounded-xl bg-ink-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-800 disabled:opacity-60"
                  >
                    {uploadingFavicon ? "Uploading favicon..." : "📤 Upload New Favicon"}
                  </button>
                  {settings.faviconUrl && (
                    <button
                      type="button"
                      onClick={() => setSettings({ ...settings, faviconUrl: "" })}
                      className="rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Panel>
        )}

        {/* --- STATIC PAGES MANAGER --- */}
        {activeTab === "pages" && (
          <Panel title="Static Pages Manager" description="Edit the content, title, and metadata of your site's permanent static pages dynamically.">
            <div className="flex gap-2 border-b border-ink-150 pb-4 overflow-x-auto">
              {[
                { key: "about", label: "ℹ️ About Page" },
                { key: "contact", label: "✉️ Contact Us" },
                { key: "privacy-policy", label: "🔒 Privacy Policy" },
                { key: "terms", label: "📜 Terms of Use" },
                { key: "cookie-policy", label: "🍪 Cookie Policy" },
                { key: "disclaimer", label: "⚠️ Disclaimer" },
              ].map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setSelectedPageKey(p.key)}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                    selectedPageKey === p.key ? "bg-brand-600 text-white font-bold" : "text-ink-600 hover:bg-ink-50"
                  } whitespace-nowrap`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {(() => {
              const page = pages[selectedPageKey] || { title: "", subtitle: "", content: "", updatedAt: "" };
              return (
                <div className="mt-6 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field
                      label="Page Title"
                      value={page.title}
                      onChange={(v) => setPages({ ...pages, [selectedPageKey]: { ...page, title: v } })}
                      required
                    />
                    <Field
                      label="Last Updated (YYYY-MM-DD)"
                      value={page.updatedAt || ""}
                      onChange={(v) => setPages({ ...pages, [selectedPageKey]: { ...page, updatedAt: v } })}
                    />
                  </div>
                  <Field
                    label="Page Subtitle / Meta Description"
                    value={page.subtitle}
                    onChange={(v) => setPages({ ...pages, [selectedPageKey]: { ...page, subtitle: v } })}
                  />
                  <div>
                    <label className="block text-sm font-semibold text-ink-700">
                      Page Content (Markdown allowed)
                      <textarea
                        value={page.content}
                        onChange={(e) => setPages({ ...pages, [selectedPageKey]: { ...page, content: e.target.value } })}
                        rows={16}
                        className="mt-2 w-full rounded-xl border border-ink-200 px-4 py-3 text-sm font-mono transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                        placeholder="Write dynamic content here..."
                        required
                      />
                    </label>
                  </div>
                </div>
              );
            })()}
          </Panel>
        )}

        {/* --- ADVERTISEMENTS --- */}
        {activeTab === "ads" && (
          <Panel title="Google Adsense & Slots" description="Configure your Google Adsense Publisher ID and place individual ad unit slots across template areas.">
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="AdSense Publisher ID"
                value={settings.ads.publisherId}
                onChange={(v) => setSettings({ ...settings, ads: { ...settings.ads, publisherId: v } })}
                placeholder="ca-pub-2475160357256110"
              />
              <Field
                label="Homepage Banner Slot"
                value={settings.ads.homepageBannerSlot}
                onChange={(v) => setSettings({ ...settings, ads: { ...settings.ads, homepageBannerSlot: v } })}
                placeholder="Ad slot numerical ID"
              />
              <Field
                label="Category Archive Banner Slot"
                value={settings.ads.categoryBannerSlot}
                onChange={(v) => setSettings({ ...settings, ads: { ...settings.ads, categoryBannerSlot: v } })}
                placeholder="Ad slot numerical ID"
              />
              <Field
                label="Tools Index Page Slot"
                value={settings.ads.toolsIndexSlot}
                onChange={(v) => setSettings({ ...settings, ads: { ...settings.ads, toolsIndexSlot: v } })}
                placeholder="Ad slot numerical ID"
              />
              <Field
                label="Single Tool Inline Slot"
                value={settings.ads.toolInlineSlot}
                onChange={(v) => setSettings({ ...settings, ads: { ...settings.ads, toolInlineSlot: v } })}
                placeholder="Ad slot numerical ID"
              />
              <Field
                label="Single Tool Sidebar Slot"
                value={settings.ads.toolSidebarSlot}
                onChange={(v) => setSettings({ ...settings, ads: { ...settings.ads, toolSidebarSlot: v } })}
                placeholder="Ad slot numerical ID"
              />
            </div>
            <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-4 text-sm text-brand-800">
              📌 **Info**: If the AdSense Publisher ID is empty or set to test codes, ad placements will render as safe placeholders in development/preview to prevent policy violations. Setting it to your publisher ID will initiate actual ads loading.
            </div>
          </Panel>
        )}

        {/* --- CATEGORIES & SUBCATEGORIES --- */}
        {activeTab === "categories" && (
          <Panel title="Categories & Subcategories Manager" description="Organize your blog articles using categories and nested subcategories.">
            <button
              type="button"
              onClick={() => {
                const newCat: BlogCategory = {
                  id: `category-${Date.now()}`,
                  name: "New Category",
                  slug: "new-category",
                  description: "",
                  parentId: null
                };
                setBlog({ ...blog, categories: [...blog.categories, newCat] });
              }}
              className="mb-4 rounded-xl bg-ink-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-800"
            >
              ➕ Add Category
            </button>

            {blog.categories.length === 0 ? (
              <p className="text-sm text-ink-500">No categories created yet.</p>
            ) : (
              <div className="space-y-4">
                {blog.categories.map((c, i) => (
                  <div key={c.id} className="rounded-2xl border border-ink-150 p-5 bg-white shadow-sm space-y-4">
                    <div className="grid gap-4 md:grid-cols-3">
                      <Field
                        label="Category Name"
                        value={c.name}
                        onChange={(v) => {
                          const slug = slugifyText(v);
                          setBlog({
                            ...blog,
                            categories: replaceAt(blog.categories, i, { ...c, name: v, slug })
                          });
                        }}
                        required
                      />
                      <Field
                        label="Slug (Auto-generated)"
                        value={c.slug}
                        onChange={(v) => {
                          setBlog({
                            ...blog,
                            categories: replaceAt(blog.categories, i, { ...c, slug: v, id: v })
                          });
                        }}
                        required
                      />
                      <label className="block text-sm font-medium text-ink-700">
                        Parent Category (Hierarchy)
                        <select
                          value={c.parentId || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setBlog({
                              ...blog,
                              categories: replaceAt(blog.categories, i, { ...c, parentId: val ? val : null })
                            });
                          }}
                          className="mt-2 w-full rounded-xl border border-ink-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                        >
                          <option value="">-- No Parent (Main Category) --</option>
                          {blog.categories
                            .filter(other => other.id !== c.id && !other.parentId)
                            .map(other => (
                              <option key={other.id} value={other.id}>{other.name}</option>
                            ))}
                        </select>
                      </label>
                    </div>
                    <TextArea
                      label="Description"
                      value={c.description}
                      onChange={(v) => {
                        setBlog({
                          ...blog,
                          categories: replaceAt(blog.categories, i, { ...c, description: v })
                        });
                      }}
                    />
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setBlog({
                            ...blog,
                            categories: blog.categories.filter((_, idx) => idx !== i)
                          });
                        }}
                        className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        🗑️ Delete Category
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Panel>
        )}

        {/* --- BLOG POSTS --- */}
        {activeTab === "posts" && (
          <div>
            {editingPostId === null ? (
              <Panel title="Blog Articles" description="Create, search, filter and edit your articles and guides.">
                {/* Search & Actions Bar */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-1 flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      placeholder="Search articles by title or slug..."
                      value={postSearch}
                      onChange={(e) => setPostSearch(e.target.value)}
                      className="rounded-xl border border-ink-200 px-4 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 flex-1"
                    />
                    <select
                      value={postCategoryFilter}
                      onChange={(e) => setPostCategoryFilter(e.target.value)}
                      className="rounded-xl border border-ink-200 px-4 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 shrink-0"
                    >
                      <option value="">All Categories</option>
                      {blog.categories.map(cat => (
                        <option key={cat.id} value={cat.slug}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const newId = `post-${Date.now()}`;
                      const newP: BlogPost = {
                        id: newId,
                        slug: "new-article",
                        title: "New Article Draft",
                        excerpt: "",
                        content: "",
                        category: blog.categories[0]?.slug || "guides",
                        tags: [],
                        published: false,
                        publishedAt: new Date().toISOString().substring(0, 10),
                        updatedAt: new Date().toISOString().substring(0, 10),
                        author: settings.author || "CrispCook Editorial Team",
                        seoTitle: "",
                        seoDescription: "",
                        seoKeywords: []
                      };
                      setBlog({ ...blog, posts: [newP, ...blog.posts] });
                      setEditingPostId(newId);
                    }}
                    className="rounded-xl bg-ink-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-800 shrink-0"
                  >
                    ➕ New Article
                  </button>
                </div>

                {/* Posts List */}
                {filteredPosts.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-ink-200 py-16 text-center text-ink-500">
                    No articles found matching your criteria.
                  </div>
                ) : (
                  <div className="divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-150 bg-white">
                    {filteredPosts.map((post) => (
                      <div key={post.id} className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center hover:bg-ink-25/50 transition">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              post.published ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                            }`}>
                              {post.published ? "Live" : "Draft"}
                            </span>
                            <span className="text-xs text-ink-400">/{post.category}</span>
                          </div>
                          <h3 className="text-md font-bold text-ink-900">{post.title}</h3>
                          <p className="text-xs text-ink-500 font-mono">{post.slug}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingPostId(post.id)}
                            className="rounded-xl border border-ink-200 px-4 py-2 text-xs font-semibold text-ink-700 hover:bg-ink-50"
                          >
                            ✏️ Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete "${post.title}"?`)) {
                                setBlog({ ...blog, posts: blog.posts.filter(p => p.id !== post.id) });
                              }
                            }}
                            className="rounded-xl border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Panel>
            ) : (
              /* Single Post Editor View */
              (() => {
                const postIndex = blog.posts.findIndex(p => p.id === editingPostId);
                if (postIndex === -1) {
                  setEditingPostId(null);
                  return null;
                }
                const post = blog.posts[postIndex];
                return (
                  <Panel 
                    title={`Edit Article: ${post.title}`}
                    description="Update the content, SEO, tags and publish settings."
                  >
                    <div className="flex justify-between items-center mb-6">
                      <button
                        type="button"
                        onClick={() => setEditingPostId(null)}
                        className="rounded-xl border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700 hover:bg-ink-50"
                      >
                        ← Back to List
                      </button>
                      <button
                        type="button"
                        onClick={saveAll}
                        disabled={saving}
                        className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-700 disabled:opacity-60"
                      >
                        {saving ? "Saving..." : "Save Now"}
                      </button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <Field
                        label="Article Title"
                        value={post.title}
                        onChange={(v) => {
                          const slug = slugifyText(v);
                          setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, title: v, slug, id: slug }) });
                        }}
                        required
                      />
                      <Field
                        label="Slug URL Path"
                        value={post.slug}
                        onChange={(v) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, slug: v, id: v }) })}
                        required
                      />
                      <label className="block text-sm font-medium text-ink-700">
                        Category
                        <select
                          value={post.category}
                          onChange={(e) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, category: e.target.value }) })}
                          className="mt-2 w-full rounded-xl border border-ink-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                        >
                          {blog.categories.map(cat => (
                            <option key={cat.id} value={cat.slug}>{cat.name}</option>
                          ))}
                        </select>
                      </label>
                      <Field
                        label="Author"
                        value={post.author}
                        onChange={(v) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, author: v }) })}
                        required
                      />
                      <Field
                        label="Publish Date (YYYY-MM-DD)"
                        value={post.publishedAt}
                        onChange={(v) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, publishedAt: v }) })}
                        type="date"
                      />
                      <Field
                        label="Last Updated Date (YYYY-MM-DD)"
                        value={post.updatedAt}
                        onChange={(v) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, updatedAt: v }) })}
                        type="date"
                      />
                    </div>

                    <div className="my-4">
                      <label className="flex items-center gap-2 text-sm font-semibold text-ink-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={post.published}
                          onChange={(e) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, published: e.target.checked }) })}
                          className="h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500"
                        />
                        Publish instantly (Visible to readers)
                      </label>
                    </div>

                    <TextArea
                      label="Short Excerpt (Summary on catalog page)"
                      value={post.excerpt}
                      onChange={(v) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, excerpt: v }) })}
                    />

                    <div className="my-4">
                      <label className="block text-sm font-semibold text-ink-700">
                        Article Content (Markdown allowed)
                        <textarea
                          value={post.content}
                          onChange={(e) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, content: e.target.value }) })}
                          rows={18}
                          className="mt-2 w-full rounded-xl border border-ink-200 px-4 py-3 text-sm font-mono transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                          placeholder="## Heading\n\nWrite article text here..."
                          required
                        />
                      </label>
                    </div>

                    <div className="mt-8 border-t border-ink-100 pt-6 space-y-4">
                      <h3 className="text-lg font-bold text-ink-900">Search Engine Optimization (SEO)</h3>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Field
                          label="Meta Title (Defaults to Title if empty)"
                          value={post.seoTitle || ""}
                          onChange={(v) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, seoTitle: v }) })}
                        />
                        <Field
                          label="Article Tags (comma-separated)"
                          value={post.tags.join(", ")}
                          onChange={(v) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, tags: splitList(v) }) })}
                        />
                        <TextArea
                          label="Meta Description (Defaults to Excerpt if empty)"
                          value={post.seoDescription || ""}
                          onChange={(v) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, seoDescription: v }) })}
                        />
                        <TextArea
                          label="SEO Keywords (comma-separated)"
                          value={post.seoKeywords.join(", ")}
                          onChange={(v) => setBlog({ ...blog, posts: replaceAt(blog.posts, postIndex, { ...post, seoKeywords: splitList(v) }) })}
                        />
                      </div>
                    </div>
                  </Panel>
                );
              })()
            )}
          </div>
        )}

        {/* --- ADMIN ACCOUNT PROFILE --- */}
        {activeTab === "profile" && (
          <Panel title="Admin Credentials & Security" description="Update the administrator username, email, and password.">
            {profileStatus && (
              <div
                className={`mb-6 rounded-xl px-4 py-3 text-sm font-semibold ${
                  profileStatus.type === "success" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {profileStatus.message}
              </div>
            )}

            <form onSubmit={updateProfile} className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block text-sm font-medium text-ink-700">
                  Username
                  <input
                    type="text"
                    required
                    value={profile.username}
                    onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                    className="mt-2 w-full rounded-xl border border-ink-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                  />
                </label>
                <label className="block text-sm font-medium text-ink-700">
                  Contact/Admin Email
                  <input
                    type="email"
                    required
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="mt-2 w-full rounded-xl border border-ink-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                  />
                </label>
              </div>

              <div className="border-t border-ink-100 pt-6">
                <h3 className="text-md font-bold text-ink-800 mb-4">Change Password</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block text-sm font-medium text-ink-700">
                    New Password
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Leave blank to keep current"
                      className="mt-2 w-full rounded-xl border border-ink-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                    />
                  </label>
                  <label className="block text-sm font-medium text-ink-700">
                    Confirm New Password
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Leave blank to keep current"
                      className="mt-2 w-full rounded-xl border border-ink-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                    />
                  </label>
                </div>
              </div>

              <div className="border-t border-ink-100 pt-6">
                <label className="block text-sm font-semibold text-ink-900 max-w-md">
                  Current Password (Required to apply changes)
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-ink-200 px-3 py-2.5 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="rounded-xl bg-ink-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-ink-800"
              >
                🔒 Apply Profile Changes
              </button>
            </form>
          </Panel>
        )}
      </main>
    </div>
  );
}

function Panel({ title, children, description }: { title: string; children: React.ReactNode; description?: string }) {
  return (
    <section className="rounded-2xl border border-ink-150 bg-white p-6 shadow-sm">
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
  onChange: (next: string) => void;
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
  onChange: (next: string) => void;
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

function splitList(value: string) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

function replaceAt<T>(items: T[], index: number, next: T) {
  return items.map((item, i) => (i === index ? next : item));
}

function slugifyText(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
