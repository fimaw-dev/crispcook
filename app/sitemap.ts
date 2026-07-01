import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { tools, categories } from "@/lib/tools";
import { getBlogData } from "@/lib/cms";

/**
 * Generates /sitemap.xml automatically from the tools registry and blog data.
 * Every new tool or blog post added appears here without extra work.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/tools",
    "/blog",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/cookie-policy",
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "/blog" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : 0.7,
  }));

  const categoryRoutes = categories.map((c) => ({
    url: `${site.url}/category/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const toolRoutes = tools.map((t) => ({
    url: `${site.url}/tools/${t.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  let blogPostRoutes: MetadataRoute.Sitemap = [];
  try {
    const blogData = await getBlogData();
    blogPostRoutes = blogData.posts
      .filter((post) => post.published)
      .map((post) => ({
        url: `${site.url}/blog/${post.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      }));
  } catch (err) {
    console.error("Error generating blog post sitemap routes:", err);
  }

  return [...staticRoutes, ...categoryRoutes, ...toolRoutes, ...blogPostRoutes];
}
