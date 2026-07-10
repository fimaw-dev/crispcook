import { promises as fs } from "fs";
import * as path from "path";
import slugify from "slugify";

const contentDir = path.join(process.cwd(), "content");
const settingsPath = path.join(contentDir, "settings.json");
const blogPath = path.join(contentDir, "blog.json");
const pagesPath = path.join(contentDir, "pages.json");
const dataDir = path.join(process.cwd(), "data");
const uploadsPath = path.join(dataDir, "uploads.json");
const uploadsDir = path.join(process.cwd(), "public", "uploads");

// ─── Interfaces ──────────────────────────────────────────────────────────

export interface StaticPage {
  title: string;
  subtitle: string;
  updatedAt: string;
  content: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  description: string;
  keywords: string[];
  logoText: string;
  logoUrl: string;
  faviconUrl: string;
  siteUrl: string;
  author: string;
  email: string;
  locale: string;
  themeColor: string;
  twitterHandle: string;
  social: {
    twitter: string;
    pinterest: string;
    facebook: string;
  };
  googleSiteVerification: string;
  ads: {
    publisherId: string;
    homepageBannerSlot: string;
    categoryBannerSlot: string;
    toolInlineSlot: string;
    toolSidebarSlot: string;
    toolsIndexSlot: string;
  };
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  parentId?: string | null;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  published: boolean;
  publishedAt: string;
  updatedAt: string;
  author: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
}

export interface BlogData {
  categories: BlogCategory[];
  posts: BlogPost[];
}

export interface UploadedFile {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  path: string;
  uploadedBy: string;
  createdAt: string;
}

export interface ApiResponse<T = unknown> {
  ok: boolean;
  data?: T;
  error?: string;
  errors?: Record<string, string[]>;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface FilterParams {
  search?: string;
  status?: string;
  categoryId?: string;
  isActive?: boolean;
  type?: string;
  placement?: string;
  dateFrom?: string;
  dateTo?: string;
}

// ─── File Helpers ────────────────────────────────────────────────────────

async function ensureDir(dirPath: string) {
  await fs.mkdir(dirPath, { recursive: true });
}

async function readJsonFile<T>(filePath: string, defaultValue: T): Promise<T> {
  try {
    const exists = await fs.access(filePath).then(() => true).catch(() => false);
    if (!exists) {
      const fileName = path.basename(filePath);
      const defaultPath = path.join(process.cwd(), "content-default", fileName);
      const defaultExists = await fs.access(defaultPath).then(() => true).catch(() => false);
      if (defaultExists) {
        await fs.mkdir(path.dirname(filePath), { recursive: true });
        await fs.copyFile(defaultPath, filePath);
      }
    }
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data) as T;
  } catch {
    return defaultValue;
  }
}

async function writeJsonFile<T>(filePath: string, data: T): Promise<void> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// ─── Ads TXT Helpers ─────────────────────────────────────────────────────

const adsTxtPath = path.join(process.cwd(), "public", "ads.txt");

export async function updateAdsTxt(publisherId: string): Promise<void> {
  const content = `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0`;
  await fs.writeFile(adsTxtPath, content, "utf-8");
}

// ─── Settings (Dynamic with Cache) ──────────────────────────────────────

let settingsCache: { data: SiteSettings; timestamp: number } | null = null;
const SETTINGS_CACHE_TTL = 30_000; // 30 seconds

export async function getSiteSettings(): Promise<SiteSettings> {
  const currentTime = Date.now();
  if (settingsCache && currentTime - settingsCache.timestamp < SETTINGS_CACHE_TTL) {
    return settingsCache.data;
  }
  const data = await readJsonFile<SiteSettings>(settingsPath, {
    siteName: "CrispCook",
    tagline: "Free Cooking, Kitchen & Nutrition Tools",
    description: "CrispCook is a free suite of practical cooking, baking, kitchen, and nutrition calculators built to help home cooks make faster, more accurate decisions.",
    keywords: [
      "cooking calculator",
      "kitchen tools",
      "recipe converter",
      "nutrition calculator",
      "calorie calculator",
      "macro calculator",
      "free online tools"
    ],
    logoText: "🍳",
    logoUrl: "",
    faviconUrl: "/favicon.ico",
    siteUrl: "https://crispcook.com",
    author: "CrispCook Editorial Team",
    email: "hello@crispcook.com",
    locale: "en_US",
    themeColor: "#059669",
    twitterHandle: "",
    social: { twitter: "", pinterest: "", facebook: "" },
    googleSiteVerification: "",
    ads: {
      publisherId: "ca-pub-2475160357256110",
      homepageBannerSlot: "",
      categoryBannerSlot: "",
      toolInlineSlot: "",
      toolSidebarSlot: "",
      toolsIndexSlot: "",
    },
  });
  settingsCache = { data, timestamp: currentTime };
  return data;
}

export function invalidateSettingsCache(): void {
  settingsCache = null;
}

export async function saveSiteSettings(settings: SiteSettings): Promise<SiteSettings> {
  await ensureDir(contentDir);
  await writeJsonFile(settingsPath, settings);
  invalidateSettingsCache();
  return settings;
}

// ─── Ads Helpers ─────────────────────────────────────────────────────────

export async function getAdsConfig(): Promise<SiteSettings["ads"]> {
  const settings = await getSiteSettings();
  return settings.ads;
}

export async function saveAdsConfig(ads: SiteSettings["ads"]): Promise<void> {
  const settings = await getSiteSettings();
  settings.ads = ads;
  await saveSiteSettings(settings);
  await updateAdsTxt(ads.publisherId);
}

// ─── Upload Helpers ─────────────────────────────────────────────────────

export async function ensureUploadsDir(): Promise<void> {
  await fs.mkdir(uploadsDir, { recursive: true });
}

export async function saveUploadedFile(fileName: string, filePath: string): Promise<string> {
  return `/uploads/${fileName}`;
}

// ─── Helpers ─────────────────────────────────────────────────────────────

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function slugifyText(text: string): string {
  return slugify(text, { lower: true, strict: true });
}

export function getTimestamp(): string {
  return new Date().toISOString();
}

export function ok<T>(data: T, meta?: ApiResponse["meta"]): ApiResponse<T> {
  return { ok: true, data, meta };
}

export function fail(error: string, errors?: Record<string, string[]>): ApiResponse<never> {
  return { ok: false, error, errors };
}

// ─── Blog Data ──────────────────────────────────────────────────────────

export async function getBlogData(): Promise<BlogData> {
  return readJsonFile<BlogData>(blogPath, { categories: [], posts: [] });
}

export async function saveBlogData(data: BlogData): Promise<BlogData> {
  await ensureDir(contentDir);
  await writeJsonFile(blogPath, data);
  return data;
}

// ─── Pages Data ──────────────────────────────────────────────────────────

export async function getPagesData(): Promise<Record<string, StaticPage>> {
  return readJsonFile<Record<string, StaticPage>>(pagesPath, {});
}

export async function savePagesData(data: Record<string, StaticPage>): Promise<Record<string, StaticPage>> {
  await ensureDir(contentDir);
  await writeJsonFile(pagesPath, data);
  return data;
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const data = await getBlogData();
  return data.posts.filter((post) => post.published);
}

export async function getPublishedPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const posts = await getPublishedPosts();
  return posts.find((post) => post.slug === slug);
}

// ─── Category CRUD ───────────────────────────────────────────────────────

export async function getCategories(): Promise<BlogCategory[]> {
  const blogData = await getBlogData();
  return blogData.categories;
}

export async function getCategoryById(id: string): Promise<BlogCategory | undefined> {
  const categories = await getCategories();
  return categories.find((cat) => cat.id === id);
}

export async function saveCategories(categories: BlogCategory[]): Promise<void> {
  const blogData = await getBlogData();
  blogData.categories = categories;
  await saveBlogData(blogData);
}

export async function createCategory(category: Omit<BlogCategory, "id">): Promise<BlogCategory> {
  const categories = await getCategories();
  const newCategory = { ...category, id: slugify(category.slug, { lower: true }) };
  categories.push(newCategory);
  await saveCategories(categories);
  return newCategory;
}

export async function updateCategory(id: string, updates: Partial<BlogCategory>): Promise<BlogCategory | undefined> {
  const categories = await getCategories();
  const index = categories.findIndex((cat) => cat.id === id);
  if (index === -1) return undefined;
  categories[index] = { ...categories[index], ...updates };
  await saveCategories(categories);
  return categories[index];
}

export async function deleteCategory(id: string): Promise<boolean> {
  const categories = await getCategories();
  const initialLength = categories.length;
  const updatedCategories = categories.filter((cat) => cat.id !== id);
  if (updatedCategories.length === initialLength) return false;
  await saveCategories(updatedCategories);
  return true;
}

// ─── Post CRUD ───────────────────────────────────────────────────────────

export async function getPosts(): Promise<BlogPost[]> {
  const blogData = await getBlogData();
  return blogData.posts;
}

export async function getPostById(id: string): Promise<BlogPost | undefined> {
  const posts = await getPosts();
  return posts.find((post) => post.id === id);
}

export async function savePosts(posts: BlogPost[]): Promise<void> {
  const blogData = await getBlogData();
  blogData.posts = posts;
  await saveBlogData(blogData);
}

export async function createPost(post: Omit<BlogPost, "id">): Promise<BlogPost> {
  const posts = await getPosts();
  const newPost = { ...post, id: slugify(post.slug, { lower: true }) };
  posts.push(newPost);
  await savePosts(posts);
  return newPost;
}

export async function updatePost(id: string, updates: Partial<BlogPost>): Promise<BlogPost | undefined> {
  const posts = await getPosts();
  const index = posts.findIndex((post) => post.id === id);
  if (index === -1) return undefined;
  posts[index] = { ...posts[index], ...updates };
  await savePosts(posts);
  return posts[index];
}

export async function deletePost(id: string): Promise<boolean> {
  const posts = await getPosts();
  const initialLength = posts.length;
  const updatedPosts = posts.filter((post) => post.id !== id);
  if (updatedPosts.length === initialLength) return false;
  await savePosts(updatedPosts);
  return true;
}

// ─── Upload Records CRUD ────────────────────────────────────────────────

export async function getUploads(): Promise<UploadedFile[]> {
  return readJsonFile<UploadedFile[]>(uploadsPath, []);
}

export async function createUploadRecord(file: UploadedFile): Promise<UploadedFile> {
  await ensureDir(dataDir);
  const uploads = await readJsonFile<UploadedFile[]>(uploadsPath, []);
  uploads.push(file);
  await writeJsonFile(uploadsPath, uploads);
  return file;
}

export async function deleteUploadRecord(id: string): Promise<boolean> {
  await ensureDir(dataDir);
  const uploads = await readJsonFile<UploadedFile[]>(uploadsPath, []);
  const record = uploads.find((u) => u.id === id);

  if (!record) return false;

  try {
    const filePath = path.join(process.cwd(), "public", record.path);
    await fs.unlink(filePath);
  } catch {
    // File might not exist, continue
  }

  const filtered = uploads.filter((u) => u.id !== id);
  await writeJsonFile(uploadsPath, filtered);
  return true;
}

export function getPublicUploadPath(filename: string): string {
  return `/uploads/${filename}`;
}

export function validateUploadFile(
  filename: string,
  mimeType: string,
  maxSizeBytes: number = 5 * 1024 * 1024
): { valid: boolean; error?: string } {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
    "image/svg+xml",
    "application/pdf",
    "text/plain",
  ];

  const allowedExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".pdf", ".txt"];
  const ext = path.extname(filename).toLowerCase();

  if (!allowedTypes.includes(mimeType)) {
    return { valid: false, error: `File type "${mimeType}" is not allowed.` };
  }

  if (!allowedExtensions.includes(ext)) {
    return { valid: false, error: `File extension ".${ext}" is not allowed.` };
  }

  return { valid: true };
}

// ─── Initialization ──────────────────────────────────────────────────────

export async function initializeDataFiles(): Promise<void> {
  await ensureDir(uploadsDir);
  await ensureDir(dataDir);
  await ensureDir(contentDir);
}
