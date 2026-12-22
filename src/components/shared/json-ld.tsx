import { site } from "@/config/site";

/** Renders schema.org structured data. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}

export const absoluteUrl = (path: string) => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
const pageUrl = (path: string) => absoluteUrl(path.endsWith("/") ? path : `${path}/`);

/** Breadcrumb trail from the home page; each item is [name, path]. */
export function breadcrumbs(items: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: pageUrl(path) })),
  };
}

export const organizationRef = { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.brandName, url: `${site.url}/` };

/** FAQPage from question/answer pairs that are visible on the page. */
export function faqPage(items: { question: string; answer: string }[]) {
  return { "@type": "FAQPage", mainEntity: items.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) };
}
