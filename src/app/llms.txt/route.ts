import { site } from "@/config/site";
import { countries } from "@/data/countries";
import { industries } from "@/data/industries";
import { workforceIndex } from "@/data/workforce-index";
import { services } from "@/data/services";
import recruitmentData from "@/data/recruitment/blog.json";

// Plain-text site summary for AI assistants and answer engines (https://llmstxt.org).
export const dynamic = "force-static";

const link = (name: string, path: string, note?: string) => `- [${name}](${site.url}${path}/)${note ? `: ${note}` : ""}`;

export function GET() {
  const body = [
    `# ${site.brandName}`,
    "",
    `> ${site.brandName} (${site.legalName}) is an overseas manpower recruitment company in India. It helps international employers hire skilled, semi-skilled and technical Indian workers, from a single specialist to bulk teams, and guides Indian candidates preparing for overseas work.`,
    "",
    "Main destinations: the Gulf (UAE, Saudi Arabia, Qatar, Oman, Kuwait, Bahrain), Europe (Germany, Poland, Romania, Portugal, Czech Republic, United Kingdom), Russia, Israel and Japan.",
    "",
    "## Key pages",
    link("Home", "", "overview of overseas recruitment from India"),
    link("Services", "/services"),
    link("For employers", "/employers", "how international employers hire from India"),
    link("Recruitment process", "/process"),
    link("Workforce directory", "/workforce", "role guides for hiring Indian workers"),
    link("Candidate guide", "/find-a-job", "documents, offer checks and FAQs for Indians going abroad"),
    link("Visa services", "/glossary"),
    link("Recruitment standards", "/compliance"),
    link("Contact", "/contact"),
    "",
    "## Services",
    ...services.map(service => `- ${service.title.en}: ${service.description.en}`),
    "",
    "## Industries",
    ...industries.map(item => link(item.title.en, `/industries/${item.slug}`, item.description.en)),
    "",
    "## Roles",
    ...workforceIndex.map(role => link(role.title, `/workforce/${role.slug}`)),
    "",
    "## Countries",
    ...countries.map(item => link(item.name.en, `/countries/${item.slug}`, item.description.en)),
    "",
    "## Guides",
    ...recruitmentData.posts.map(post => link(post.title, `/blog/${post.slug}`, post.excerpt)),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
