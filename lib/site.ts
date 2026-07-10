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