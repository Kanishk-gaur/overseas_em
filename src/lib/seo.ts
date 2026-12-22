import { site } from "@/config/site";
import { countries } from "@/data/countries";
import { industries } from "@/data/industries";
import { workforceIndex } from "@/data/workforce-index";
import { countrySearchNames, pageKeywords } from "@/lib/keywords";

const roleTitles = workforceIndex.map(role => role.title);
const destinationNames = countries.filter(item => item.slug !== "other-destinations").map(item => countrySearchNames(item.slug, item.name.en)[0]);

/**
 * English search-engine titles and descriptions.
 *
 * Page files keep their short, translatable titles (pageMetadata's first argument is
 * catalogued for every language). These English-only values replace them in <title>,
 * Open Graph and the description meta tag, so search results show the terms people
 * actually search for. The template adds " | Aaroham Overseas" to every title but the home page's.
 */
type Seo = { title?: string; description?: string; keywords?: string[]; image?: { url: string; alt: string } };

/** Terms the whole site targets; every page gets these plus its own. */
export const siteKeywords = ["overseas manpower recruitment", "manpower recruitment agency in India", "overseas recruitment agency", "hire workers from India", "Indian workforce for overseas employers", "skilled workers from India"];

const pages: Record<string, Seo> = {
  "/": {
    title: "Overseas Manpower Recruitment Agency in India",
    description: "Overseas manpower recruitment from India. Hire skilled, semi-skilled and technical Indian workers for the Gulf, Europe, Japan, Israel and Russia, from one specialist to bulk teams.",
    keywords: ["bulk manpower supply from India", "manpower consultancy for Gulf", "recruitment agency for Europe", "Indian workers for Gulf countries"],
  },
  "/about": { title: "About Us – Overseas Recruitment Agency in India", keywords: ["Indian recruitment company", "overseas recruitment company India"] },
  "/services": {
    title: "Overseas Manpower Recruitment Services",
    description: "Overseas manpower recruitment services from India: skilled and technical recruitment, semi-skilled and general workforce supply, screening, documentation and deployment support.",
    keywords: ["manpower supply services", "technical recruitment India", "semi-skilled workers recruitment", "bulk hiring from India"],
  },
  "/industries": {
    title: "Industries We Recruit Indian Workers For",
    description: "Recruit Indian workers for construction, manufacturing, oil and gas, logistics, hospitality, healthcare, agriculture, facilities and IT. Explore roles by industry.",
    keywords: ["construction workers from India", "factory workers from India", "hospitality staff recruitment", "healthcare recruitment India"],
  },
  "/employers": {
    title: "Hire Skilled Workers from India – Employers",
    description: "Hire skilled workers from India for your overseas projects. Plan specialist or bulk hiring with candidate screening, trade testing support and deployment coordination.",
    keywords: ["hire Indian workers", "international employers hiring from India", "trade test India", "recruit Indian technicians"],
  },
  "/process": { title: "Our Overseas Recruitment Process", keywords: ["overseas recruitment process", "how to hire workers from India"] },
  "/contact": {
    title: "Contact Us – Hire Workers from India",
    description: "Contact Aaroham Overseas to hire workers from India. Share your hiring requirements, roles and headcount, or ask about preparing for overseas work.",
  },
  "/workforce": {
    title: "Hire Indian Workers by Role – Directory",
    description: "Hire welders, electricians, construction workers, drivers, nurses, caregivers, CNC technicians, engineers and more from India. Explore 18 workforce role guides.",
    keywords: ["hire welders from India", "hire electricians from India", "hire drivers from India", "hire nurses from India"],
  },
  "/find-a-job": {
    title: "Working Abroad from India – Candidate Guide",
    keywords: ["overseas jobs for Indians", "work abroad from India", "Gulf jobs documents checklist", "how to check overseas job offer"],
  },
  "/request-workforce": { title: "Request Workers from India – Employer Brief", keywords: ["manpower requirement", "request manpower from India"] },
  "/how-we-work": { title: "How We Work – Skilled & Bulk Hiring from India" },
  "/blog": {
    title: "Overseas Hiring & Work Visa Guides",
    description: "Guides for employers hiring from India and Indian workers going abroad: work visas for Germany, UAE, Japan, Poland, Israel and Russia, documents and hiring tips.",
    keywords: ["work visa guide", "Germany work visa for Indians", "UAE employment visa", "Japan SSW visa"],
  },
  "/case-studies": { title: "Overseas Hiring Scenarios" },
  "/compliance": { title: "Ethical Recruitment Standards", description: "How we approach candidate verification, written employment terms and worker welfare when recruiting from India for overseas employers.", keywords: ["ethical recruitment", "safe overseas recruitment"] },
  "/glossary": { keywords: ["visa services", "work visa assistance", "Schengen visa help", "visa application support India"] },
};

/** Route without a trailing slash; "/" for the home page. */
export const normalizeRoute = (path: string) => path.replace(/\/+$/, "") || "/";

export function seoFor(path: string): Seo {
  const route = normalizeRoute(path);
  if (pages[route]) return pages[route];
  const [, section, slug] = route.split("/");
  if (section === "countries") {
    const country = countries.find(item => item.slug === slug);
    if (!country) return {};
    const image = { url: country.image, alt: country.name.en };
    if (country.slug === "other-destinations") return { title: "Recruitment from India for Other Countries", image };
    const name = country.name.en;
    return { title: `Hire Indian Workers for ${name}`, description: `Recruitment from India for employers in ${name}. ${country.description.en}`, keywords: pageKeywords.country(countrySearchNames(country.slug, name)[0], roleTitles), image };
  }
  if (section === "industries") {
    const industry = industries.find(item => item.slug === slug);
    if (!industry) return {};
    const name = industry.title.en;
    return { title: `${name} Recruitment from India`, keywords: pageKeywords.industry(industry.slug), image: { url: industry.image, alt: name } };
  }
  if (section === "workforce") {
    const role = workforceIndex.find(item => item.slug === slug);
    if (!role) return {};
    return { title: `${role.title} Recruitment from India – Role Guide`, keywords: pageKeywords.role(role.title, destinationNames) };
  }
  return {};
}

/** Full document title as rendered in <title>, for client-side updates. */
export function documentTitle(path: string, title: string) {
  return normalizeRoute(path) === "/" ? `${site.brandName} | ${title}` : `${title} | ${site.brandName}`;
}
