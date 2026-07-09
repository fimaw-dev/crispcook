# CrispCook AdSense + SEO Remediation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Bring CrispCook (formerly CookTools) to a stronger AdSense- and search-ready state by tightening trust signals, removing any weak schema assumptions, and improving editorial depth where the site can look thin or generic.

**Architecture:** Keep the existing static App Router structure, but make the public-facing content more credible and less placeholder-like. Preserve the current SEO primitives already in place, then refine the copy, metadata, and structured data so every page can justify its existence to both users and search engines.

**Tech Stack:** Next.js 16 App Router, TypeScript, React 19, Tailwind CSS v4, structured data via inline JSON-LD, static generation.

---

### Task 1: Remove unverified rating schema from tool pages

**Objective:** Eliminate a high-risk SEO trust issue by removing fabricated AggregateRating data.

**Files:**
- Modify: `app/tools/[slug]/page.tsx:50-61`

**Step 1: Change schema**

Replace the `SoftwareApplication` JSON-LD block so it does not include `aggregateRating` unless the site has a real review system and verifiable ratings.

```ts
const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: tool.name,
  description: tool.description,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  url: `${site.url}/tools/${tool.slug}`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};
```

**Step 2: Verify**

Run:
```bash
npm run build
```

Expected: build succeeds and generated pages still include FAQ schema without rating markup.

---

### Task 2: Improve trust pages and contact credibility

**Objective:** Make About, Contact, and Privacy pages feel like a real publisher instead of generic policy copy.

**Files:**
- Modify: `app/about/page.tsx`
- Modify: `app/contact/page.tsx`
- Modify: `app/privacy-policy/page.tsx`
- Modify: `lib/site.ts`

**Step 1: Add real publisher-facing details**

Update `lib/site.ts` to include the actual operational identity fields you can stand behind: real publisher email, support email, social links that exist, and a production URL only when known.

**Step 2: Strengthen About page**

Add specific editorial standards, tool methodology, and an explicit content-review statement. Avoid vague “we care about accuracy” language; state how formulas/data are chosen and how corrections are handled.

**Step 3: Strengthen Contact page**

Add concrete contact routes for corrections, partnerships, and ad issues. Include response expectations and a direct note that tool feedback is welcome.

**Step 4: Tighten Privacy page**

Make the privacy text match reality exactly: what is stored, what is not stored, how ads are handled, and what analytics are actually used. Remove any claim that sounds like a placeholder if analytics are not implemented.

**Step 5: Verify**

Run:
```bash
npm run build
```

Expected: build succeeds with updated metadata and no broken imports.

---

### Task 3: Reduce thin or generic SEO signals on the home page

**Objective:** Improve first-impression quality and reduce page elements that feel like filler.

**Files:**
- Modify: `app/page.tsx`
- Modify: `components/layout/Footer.tsx`
- Modify: `components/layout/Header.tsx`

**Step 1: Tighten homepage hero copy**

Rewrite the hero and value-prop copy so it reads like a focused utility site with editorial standards, not a marketing landing page.

**Step 2: Make footer signals more credible**

Ensure footer links and publisher information are consistent with the trust pages.

**Step 3: Verify**

Run:
```bash
npm run build
```

Expected: no layout regressions; homepage remains fully static.

---

### Task 4: Final quality pass for AdSense readiness

**Objective:** Validate the final output against policy and search basics before publishing.

**Files:**
- Inspect: `app/layout.tsx`
- Inspect: `app/robots.ts`
- Inspect: `app/sitemap.ts`
- Inspect: `components/AdSlot.tsx`
- Inspect: `app/tools/[slug]/page.tsx`

**Step 1: Check policy-sensitive content**

Confirm that all ad labels are visible, placeholders are inert in development, and there is no misleading ad/content blending.

**Step 2: Check SEO essentials**

Confirm canonical URLs, sitemap entries, breadcrumb schema, FAQ schema, and metadata are present and consistent.

**Step 3: Verify**

Run:
```bash
npm run build
```

Expected: production build passes.

---

### Risks / Notes

- Do not invent user reviews or ratings just to satisfy schema markup.
- Keep policy pages aligned with the real production setup, especially ads and analytics.
- If real publisher data is not available yet, leave those fields blank or clearly placeholder-free rather than pretending they are final.
