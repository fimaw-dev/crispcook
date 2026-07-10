# Admin Panel & Site Integration Design

## Problem Statement
The admin dashboard updates are completely ignored by the frontend because:
1. `lib/site.ts` uses static imports from `settings.json`, locking in build-time configuration.
2. Next.js statically generates pages, failing to read runtime changes from CMS JSON files (blogs, pages, categories, settings).
3. The visual branding (logo, favicon) is hardcoded in the Layout, Header, and Footer components instead of deferring to the settings.
4. Changing admin credentials invalidates the current session cookie, leading to an immediate `401 Unauthorized` state.

## Architecture & Data Flow

We will fix this using a dynamic proxy approach paired with Next.js dynamic rendering flags.

### 1. Dynamic `site` Proxy Object
We will rewrite `lib/site.ts` to export dynamic getters instead of a static object.
- **Server Side:** It will dynamically use `fs.readFileSync` to read `content/settings.json` on the fly.
- **Client Side:** We will inject a `<script>` in the root layout (`app/layout.tsx`) that sets `window.__SITE_SETTINGS__ = ${JSON.stringify(siteSettings)}`. The proxy will read from `window.__SITE_SETTINGS__` if `typeof window !== "undefined"`.
- This ensures zero breaking changes to the 20+ files that import `site`.

### 2. Force Dynamic Rendering
To ensure the CMS content (Settings, Ads, Blog, Categories, Pages) reflects instantly:
- Add `export const dynamic = "force-dynamic";` and `export const revalidate = 0;` to key pages:
  - `app/layout.tsx` (Root Layout)
  - `app/page.tsx` (Home)
  - `app/blog/page.tsx` (Blog Index)
  - `app/blog/[slug]/page.tsx` (Blog Post)
  - `app/category/[slug]/page.tsx` (Category Index)
  - `app/tools/page.tsx` (Tools Index)
  - Static pages: `app/about/page.tsx`, `app/contact/page.tsx`, `app/privacy-policy/page.tsx`, `app/terms/page.tsx`, `app/disclaimer/page.tsx`, `app/cookie-policy/page.tsx`.
- We will refactor static metadata (`export const metadata = {...}`) to dynamic `export async function generateMetadata()` in `app/page.tsx` and the static pages so they pull from `site` explicitly at request time, reflecting title/description changes instantly.

### 3. Dynamic Branding Support
- Update `app/layout.tsx` to include `icons: { icon: site.faviconUrl || "/favicon.ico" }` in `generateMetadata`.
- Update `components/layout/Header.tsx` and `components/layout/Footer.tsx` to render `<img src={site.logoUrl} .../>` if `site.logoUrl` exists; otherwise fallback to the emoji/text.

### 4. Admin Profile Security Fix
- In `app/api/admin/profile/route.ts`, after `await saveAdminCredentials(updatedCreds);`, invoke `await setAdminSession()` with the new credentials to prevent locking the admin out.

## Ambiguity Check & Self-Review
- **TBD/TODOs:** None. 
- **Consistency:** The strategy keeps the site object exactly the same shape. Next.js App Router allows `dynamic = "force-dynamic"` perfectly for our static JSON persistence model, rendering it functional on every hit.
- **Scope:** Perfectly scoped to fix exactly what the user complained about (integration).

