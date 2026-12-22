import type { Metadata } from "next";
import { site } from "@/config/site";
import { documentTitle, normalizeRoute, seoFor, siteKeywords } from "@/lib/seo";

const defaultImage = { url: "/images/hero-workshop.webp", width: 1448, height: 1086, alt: "Indian skilled manufacturing professionals at work" };

// `title` and `description` are the short, translatable values (catalogued by scripts/i18n-catalog.mjs).
// Search titles and descriptions from src/lib/seo.ts take their place in the rendered English metadata.
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const seo = seoFor(path);
  const pageTitle = seo.title ?? title;
  const pageDescription = seo.description ?? description;
  const fullTitle = documentTitle(path, pageTitle);
  const canonical = normalizeRoute(path);
  return {
    title: normalizeRoute(path) === "/" ? { absolute: fullTitle } : pageTitle,
    description: pageDescription,
    keywords: [...(seo.keywords ?? []), ...siteKeywords],
    alternates: { canonical },
    openGraph: { title: fullTitle, description: pageDescription, url: canonical, siteName: site.brandName, type: "website", images: [seo.image ?? defaultImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description: pageDescription },
  };
}
