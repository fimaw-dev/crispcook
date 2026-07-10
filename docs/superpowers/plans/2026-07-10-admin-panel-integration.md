# Admin Panel & Site Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Integrate the Next.js CMS frontend dynamically with the JSON file backends by using a proxy for site settings and forcing dynamic page rendering.

**Architecture:** We will adopt a dynamic proxy `site` object in `lib/site.ts` that safely reads from the filesystem on the server and from a global variable on the client. Key Next.js page components will include `export const dynamic = "force-dynamic"` to bypass build-time static generation and reflect CMS changes immediately. Dynamic metadata generation will be applied, and branding items (logo/favicon) will be dynamically rendered across Header, Footer, and RootLayout.

**Tech Stack:** Next.js (App Router), TypeScript, Server Components

## Global Constraints
- Do not perform full static imports of `content/settings.json` in `lib/site.ts`.
- Retain exact the interface structure of `site` object so 20+ consumer files don't need changes.

---

### Task 1: Refactor `lib/site.ts` to Dynamic Proxy

**Files:**
- Modify: `lib/site.ts`

**Interfaces:**
- Consumes: `content/settings.json`, global `window.__SITE_SETTINGS__`
- Produces: `site` variable adhering to `Site` type.

- [ ] **Step 1: Rewrite lib/site.ts with getters**

```typescript
// @/lib/site.ts
import type { SiteSettings } from "./cms";

function getDynamicSettings(): SiteSettings {
  if (typeof window === "undefined") {
    try {
      const fs = require("fs");
      const path = require("path");
      const data = fs.readFileSync(path.join(process.cwd(), "content", "settings.json"), "utf-8");
      return JSON.parse(data) as SiteSettings;
    } catch {
      return require("@/content/settings.json");
    }
  }
  
  if (typeof window !== "undefined" && (window as any).__SITE_SETTINGS__) {
    return (window as any).__SITE_SETTINGS__ as SiteSettings;
  }
  
  return require("@/content/settings.json");
}

export const site = {
  get name() { return getDynamicSettings().siteName; },
  get legalName() { return getDynamicSettings().siteName; },
  get tagline() { return getDynamicSettings().tagline; },
  get description() { return getDynamicSettings().description; },
  get url() { return getDynamicSettings().siteUrl; },
  get locale() { return getDynamicSettings().locale; },
  get themeColor() { return getDynamicSettings().themeColor; },
  get twitter() { return getDynamicSettings().twitterHandle; },
  get author() { return getDynamicSettings().author; },
  get email() { return getDynamicSettings().email; },
  get adsensePublisherId() { return getDynamicSettings().ads.publisherId; },
  get googleSiteVerification() { return getDynamicSettings().googleSiteVerification; },
  get social() { return getDynamicSettings().social; },
  get keywords() { return getDynamicSettings().keywords || []; },
  get logoText() { return getDynamicSettings().logoText; },
  get logoUrl() { return getDynamicSettings().logoUrl; },
  get faviconUrl() { return getDynamicSettings().faviconUrl; },
  get ads() { return getDynamicSettings().ads; },
} as const;

export type Site = typeof site;
```

### Task 2: Inject Global Settings in `app/layout.tsx` and Make Dynamic

**Files:**
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: `site` from `lib/site.ts`, `SiteSettings` from `lib/cms`

- [ ] **Step 1: Update RootLayout to force dynamic and inject script**
Modify `app/layout.tsx` to add dynamic exports and inject script. Modify `icons` in metadata.

```typescript
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  const { site } = await import("@/lib/site");
  
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} — ${site.tagline}`,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    applicationName: site.name,
    authors: [{ name: site.author }],
    keywords: site.keywords,
    alternates: { canonical: "/" },
    icons: site.faviconUrl ? { icon: site.faviconUrl } : undefined,
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${site.name} — ${site.tagline}`,
      description: site.description,
      url: site.url,
      locale: site.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} — ${site.tagline}`,
      description: site.description,
      site: site.twitter,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    verification: site.googleSiteVerification
      ? { google: site.googleSiteVerification }
      : undefined,
    category: "food",
  };
}
```

```tsx
// Inside RootLayout Component
  const currentSettings = {
    siteName: site.name,
    tagline: site.tagline,
    description: site.description,
    siteUrl: site.url,
    locale: site.locale,
    themeColor: site.themeColor,
    twitterHandle: site.twitter,
    author: site.author,
    email: site.email,
    ads: site.ads,
    googleSiteVerification: site.googleSiteVerification,
    social: site.social,
    keywords: site.keywords,
    logoText: site.logoText,
    logoUrl: site.logoUrl,
    faviconUrl: site.faviconUrl
  };
  
// In <head>
<script dangerouslySetInnerHTML={{ __html: `window.__SITE_SETTINGS__ = ${JSON.stringify(currentSettings)};` }} />
```

### Task 3: Apply `dynamic` flag to App Routes

**Files:**
- Modify: `app/page.tsx`, `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/category/[slug]/page.tsx`, `app/tools/page.tsx`
- Modify: `app/about/page.tsx`, `app/contact/page.tsx`, `app/privacy-policy/page.tsx`, `app/terms/page.tsx`, `app/disclaimer/page.tsx`, `app/cookie-policy/page.tsx`

- [ ] **Step 1: Add dynamic exports to all dynamic pages**
Add `export const dynamic = "force-dynamic"; export const revalidate = 0;` to each. Convert static `metadata` objects to `export async function generateMetadata(...)` that uses the dynamic `site` object where appropriate.

### Task 4: Dynamic Branding in Header & Footer

**Files:**
- Modify: `components/layout/Header.tsx`
- Modify: `components/layout/Footer.tsx`

- [ ] **Step 1: Replace hardcoded emojis in Header/Footer**
Use `<img src={site.logoUrl}/>` if available, otherwise fallback to `site.logoText`.

### Task 5: Admin Profile API Session Refresh

**Files:**
- Modify: `app/api/admin/profile/route.ts`

- [ ] **Step 1: Call setAdminSession**
Ensure `await setAdminSession()` is called immediately after `saveAdminCredentials()` in the POST handler.

---
