"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { workforceIndex } from "@/data/workforce-index";
import copy from "@/locales/workforce/en.json";
import metadata from "@/locales/generated/metadata.json";
import { useLocale } from "./locale-provider";
import { documentTitle, seoFor } from "@/lib/seo";

// Static English metadata and canonicals remain available without JavaScript.
// Client language preferences do not create alternate, indexable locale URLs.
export function LocaleMetadata() {
  const pathname = usePathname();
  const { t, language } = useLocale();
  useEffect(() => {
    const route = pathname.replace(/\/$/, "") || "/";
    const role = workforceIndex.find(item => route === `/workforce/${item.slug}`);
    const entry = role ? { title: t(copy.detailTitle, undefined, { role: t(role.title) }), description: t(copy.detailDescription, undefined, { role: t(role.title) }) } : (metadata as Record<string, { title: string; description: string }>)[route];
    if (!entry) return;
    // English keeps the search titles and descriptions rendered at build time (src/lib/seo.ts).
    const seo = language === "en" ? seoFor(route) : {};
    const title = documentTitle(route, seo.title ?? t(entry.title));
    const description = seo.description ?? t(entry.description);
    const ogLocale = { en: "en_IN", hi: "hi_IN", ar: "ar_SA", he: "he_IL", ru: "ru_RU", pt: "pt_PT", cs: "cs_CZ", de: "de_DE", ja: "ja_JP", pl: "pl_PL", ro: "ro_RO" }[language];
    const values = { 'meta[name="description"]': description, 'meta[property="og:title"]': title, 'meta[property="og:description"]': description, 'meta[property="og:locale"]': ogLocale };
    const apply = () => {
      if (document.title !== title) document.title = title;
      for (const [selector, content] of Object.entries(values)) {
        const element = document.querySelector<HTMLMetaElement>(selector);
        if (element && element.content !== content) element.content = content;
      }
    };
    // Next can restore static head tags after hydration or client navigation.
    // Reapply only changed values, without creating duplicate metadata tags.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["content"] });
    apply();
    return () => observer.disconnect();
  }, [pathname, t, language]);
  return null;
}
