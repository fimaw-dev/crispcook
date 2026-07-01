import settings from "@/content/settings.json";

/**
 * Static site config — used by pages that are statically generated (SSG).
 * Values come from content/settings.json at build time.
 */
export const site = {
  name: settings.siteName,
  legalName: settings.siteName,
  tagline: settings.tagline,
  description: settings.description,
  url: settings.siteUrl,
  locale: settings.locale,
  themeColor: settings.themeColor,
  twitter: settings.twitterHandle,
  author: settings.author,
  email: settings.email,
  adsensePublisherId: settings.ads.publisherId,
  googleSiteVerification: settings.googleSiteVerification,
  social: settings.social,
  keywords: settings.keywords,
  logoText: settings.logoText,
  logoUrl: settings.logoUrl,
  faviconUrl: settings.faviconUrl,
  ads: settings.ads,
} as const;

export type Site = typeof site;
