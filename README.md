# 🍳 CookTools

A professional, SEO-first website offering **30 free cooking, baking and nutrition tools** — built with **Next.js 16 (App Router)**, **TypeScript** and **Tailwind CSS v4**. Every tool is a fully static, instantly-loading page with structured data, ready for **Google AdSense** and search engines.

## ✨ Highlights

- **30 interactive tools** across 3 categories (Cooking & Baking, Nutrition & Health, Kitchen Utilities)
- **Static Site Generation (SSG)** — every tool page is pre-rendered HTML for top performance and SEO
- **Rich SEO**: per-page metadata, canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph + Twitter cards, and JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`, `BreadcrumbList`)
- **AdSense-ready**: labeled ad slots, `ads.txt`, and all required legal pages (Privacy, Terms, Disclaimer, Cookie Policy, About, Contact)
- **Privacy-friendly**: all calculators run in the browser — no user data leaves the device
- **Accessible & responsive**: keyboard focus states, skip link, mobile-first layout

## 🗂️ Project structure

```
app/
  layout.tsx              Root layout: metadata, fonts, AdSense script, JSON-LD
  page.tsx                Homepage
  tools/page.tsx          All-tools browser (search + filter)
  tools/[slug]/page.tsx   Dynamic tool page (SSG, per-tool SEO + JSON-LD)
  category/[slug]/page.tsx Category landing pages
  about|contact|privacy-policy|terms|disclaimer|cookie-policy/
  sitemap.ts  robots.ts  manifest.ts  opengraph-image.tsx
lib/
  site.ts                 Branding, URL, AdSense id, social — single source of truth
  tools.ts                The 30-tool registry: SEO copy, FAQs, content sections
components/
  tools/                  The interactive calculators (cooking/nutrition/kitchen) + registry
  ui/Controls.tsx         Shared form & result primitives
  layout/                 Header, Footer
  AdSlot, ToolCard, Faq, Breadcrumbs, ContentPage, ToolsBrowser
```

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (pre-renders all 47 routes)
npm run start    # serve the production build
```

## ⚙️ Configuration

Open [`lib/site.ts`](lib/site.ts) and set:

| Field | What to change |
|-------|----------------|
| `url` | Your real production domain (used for canonical URLs, sitemap, OG) |
| `adsensePublisherId` | Your `ca-pub-XXXXXXXXXXXXXXXX` id — this also enables the AdSense script |
| `email`, `social` | Contact email and social profiles |
| `googleSiteVerification` | Google Search Console verification token (optional) |

Then update [`public/ads.txt`](public/ads.txt) with the same publisher id.

> While `adsensePublisherId` still contains zeros, ad slots render an inert **"Ad space"** placeholder so you never serve live ads in development.

## ➕ Adding a new tool

1. Add an entry to the `tools` array in [`lib/tools.ts`](lib/tools.ts) (slug, name, description, category, keywords, intro, FAQs, content sections).
2. Build the interactive component in the matching `components/tools/*.tsx` file using the shared primitives from `components/ui/Controls.tsx`.
3. Register it in [`components/tools/registry.tsx`](components/tools/registry.tsx) by mapping `slug → Component`.

That's it — the page, metadata, sitemap entry and structured data are generated automatically.

## 📈 Going live (SEO checklist)

- [ ] Set the real `url` in `lib/site.ts`
- [ ] Add your AdSense publisher id (`lib/site.ts` + `public/ads.txt`)
- [ ] Submit `https://yourdomain/sitemap.xml` in Google Search Console
- [ ] Apply for AdSense once the site has unique content + the legal pages (already included)

## 🚢 Deploy

Optimized for **Vercel**: push to a Git repo and import, or run `vercel`. Any Node host works via `npm run build && npm run start`.

---

Tools provide **estimates for general information only** — not medical, dietary or professional advice.
