import type { MetadataRoute } from "next";
import { workforceIndex } from "@/data/workforce-index";
import { site } from "@/config/site";
import { countries } from "@/data/countries";
import { industries } from "@/data/industries";
import recruitmentData1 from "@/data/recruitment/blog.json";
import { resourceLinks } from "@/data/recruitment";

const { posts } = recruitmentData1;
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/industries", "/employers", "/process", "/contact", "/privacy-policy", "/terms", "/disclaimer", ...resourceLinks.map(link => link.href), ...workforceIndex.map(role => "/workforce/" + role.slug), ...countries.map(country => "/countries/" + country.slug), ...industries.map(industry => "/industries/" + industry.slug), ...posts.map(post => "/blog/" + post.slug)];
  // Only blog posts carry real dates; other pages omit lastModified rather than report the build time.
  const modified = new Map(posts.map(post => ["/blog/" + post.slug, post.reviewedDate || post.date]));
  return [...new Set(paths)].map(path => ({ url: `${site.url}${path}/`, ...(modified.get(path) ? { lastModified: modified.get(path) } : {}), changeFrequency: "monthly", priority: path === "" ? 1 : .7 }));
}
