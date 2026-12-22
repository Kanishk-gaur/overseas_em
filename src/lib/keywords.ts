/**
 * Keyword phrase generator for roles, destination countries and industries.
 *
 * Self-contained (no imports) so both the site (src/lib/seo.ts) and
 * scripts/generate-keywords.mjs can use it. Pages get the ~30 phrases that match
 * their own topic; the full list (~10,000 phrases) is written to docs/keywords.csv
 * for content planning. Never put the full list on a page: stuffed keyword tags are
 * ignored by Google and treated as spam by Bing.
 */

export type KeywordRow = { keyword: string; group: string; page: string };

/** Search names for destinations, keyed by country slug. The first is the name used on pages. */
const countryAliases: Record<string, string[]> = {
  uae: ["UAE", "Dubai", "Abu Dhabi"],
  "united-kingdom": ["UK"],
  "czech-republic": ["Czech Republic"],
  "saudi-arabia": ["Saudi Arabia", "Saudi"],
};

/** Search terms per industry slug (industry titles like "Oil, Gas & Energy" don't split cleanly). */
export const industryTerms: Record<string, string[]> = {
  construction: ["construction", "infrastructure", "civil construction"],
  manufacturing: ["manufacturing", "factory", "industrial"],
  "electrical-mechanical": ["electrical", "mechanical", "MEP"],
  logistics: ["logistics", "warehouse"],
  transportation: ["transport", "driving"],
  hospitality: ["hospitality", "hotel"],
  healthcare: ["healthcare", "caregiving", "nursing"],
  agriculture: ["agriculture", "farm"],
  energy: ["oil and gas", "energy"],
  facilities: ["facilities management", "housekeeping"],
  "it-professional": ["IT", "software"],
  engineering: ["engineering", "technical"],
  "food-processing": ["food processing", "packaging"],
  "retail-sales": ["retail", "customer service"],
};

const regions = ["Gulf", "Middle East", "Europe", "GCC"];

export const countrySearchNames = (slug: string, name: string) => countryAliases[slug] ?? [name];

const plural = (role: string) => (/(staff|personnel)$/i.test(role) ? role : /(s|sh|ch|x)$/i.test(role) ? `${role}es` : `${role}s`);

/** Role × country phrases, most valuable first. */
export function roleCountryKeywords(roleTitle: string, country: string) {
  const role = roleTitle.toLowerCase(), roles = plural(role);
  return [
    `hire ${roles} from India for ${country}`, `${role} jobs in ${country} for Indians`, `${role} recruitment agency for ${country}`, `Indian ${roles} for ${country}`,
    `${role} manpower supply to ${country}`, `${role} recruitment for ${country}`, `${role} jobs in ${country}`, `${role} vacancy in ${country}`,
    `${country} ${role} jobs`, `${role} work visa ${country}`, `${role} salary in ${country}`, `overseas ${role} jobs ${country}`,
    `${role} job for Indians in ${country}`, `${roles} from India to ${country}`, `${role} hiring in ${country}`, `apply for ${role} job in ${country}`,
    `${role} manpower agency India ${country}`, `${country} visa for Indian ${roles}`, `recruit Indian ${roles} for ${country}`, `${role} jobs ${country} from India`,
  ];
}

export function roleKeywords(roleTitle: string) {
  const role = roleTitle.toLowerCase(), roles = plural(role);
  return [
    `hire ${roles} from India`, `${role} recruitment agency in India`, `${role} manpower supply`, `Indian ${roles} for overseas jobs`,
    `${role} jobs abroad for Indians`, `overseas ${role} jobs`, `${role} recruitment India`, `${role} manpower consultancy`,
    `bulk ${role} hiring`, `${role} staffing agency India`, `international ${role} recruitment`, `${role} jobs abroad`,
    `${role} trade test`, `${role} skills checklist`, `${role} job description`, `${role} interview questions`,
    `${role} jobs in Gulf for Indians`, `${role} jobs in Europe for Indians`, `${role} Gulf jobs`, `${role} Europe jobs`,
  ];
}

export function roleRegionKeywords(roleTitle: string, region: string) {
  const role = roleTitle.toLowerCase(), roles = plural(role);
  return [`${role} jobs in ${region}`, `hire ${roles} from India for ${region}`, `${role} recruitment for ${region}`, `Indian ${roles} for ${region} countries`, `${role} manpower supply ${region}`];
}

export function countryKeywords(country: string) {
  return [
    `jobs in ${country} for Indians`, `manpower agency for ${country}`, `recruitment agency for ${country}`, `hire Indian workers for ${country}`,
    `Indian workers for ${country}`, `${country} recruitment from India`, `${country} manpower supply`, `${country} work visa for Indians`,
    `${country} work permit`, `${country} jobs from India`, `${country} employment visa`, `${country} visa process for Indians`,
    `${country} visa documents checklist`, `overseas jobs in ${country}`, `${country} job vacancies for Indians`, `skilled workers for ${country}`,
    `semi-skilled workers for ${country}`, `${country} manpower consultancy India`, `bulk manpower for ${country}`, `${country} visa agency India`,
    `how to get job in ${country} from India`, `${country} work visa requirements`, `${country} visa sponsorship jobs`, `${country} recruitment agency in India`,
    `${country} jobs for freshers from India`,
  ];
}

export function industryKeywords(term: string) {
  return [
    `${term} recruitment agency India`, `${term} manpower supply`, `${term} workers from India`, `hire ${term} workers from India`,
    `${term} recruitment from India`, `${term} jobs abroad for Indians`, `overseas ${term} jobs`, `${term} staffing agency`,
    `${term} manpower consultancy`, `${term} jobs in Gulf`, `${term} jobs in Europe`, `bulk ${term} workers`,
  ];
}

export function industryCountryKeywords(term: string, country: string) {
  return [`${term} jobs in ${country}`, `${term} workers for ${country}`, `${term} recruitment for ${country}`, `${term} manpower supply ${country}`, `${term} jobs in ${country} for Indians`, `hire ${term} workers for ${country}`, `${term} companies in ${country} hiring Indians`, `${term} visa ${country}`];
}

export const genericKeywords = [
  "overseas manpower recruitment", "manpower recruitment agency in India", "overseas recruitment agency", "hire workers from India", "Indian workforce for overseas employers", "skilled workers from India",
  "overseas recruitment agency in India", "international recruitment agency India", "manpower consultancy in India", "manpower supply from India", "foreign recruitment agency India",
  "overseas placement agency", "overseas job consultancy India", "Gulf recruitment agency India", "Europe recruitment agency India", "bulk manpower supply from India",
  "semi-skilled workers from India", "unskilled workers from India", "technical manpower from India", "blue collar workers from India", "Indian labour supply overseas",
  "recruit Indian workers", "hire Indian employees abroad", "Indian manpower agency", "ethical recruitment India", "MEA registered recruitment agent",
  "emigration clearance process", "ECR passport jobs abroad", "overseas jobs for Indians", "work abroad from India", "foreign jobs for Indians",
  "Gulf jobs for Indians", "Europe jobs for Indians", "visa sponsorship jobs for Indians", "how to check overseas job offer", "fake overseas job agent check",
  "documents for overseas job", "medical test for Gulf jobs", "trade test centre India", "overseas employment agency", "international staffing from India",
];

const unique = (rows: KeywordRow[]) => {
  const seen = new Set<string>();
  return rows.filter(row => { const key = row.keyword.toLowerCase(); if (seen.has(key)) return false; seen.add(key); return true; });
};

/** Every phrase, de-duplicated, each tagged with the page that should target it. */
export function allKeywords({ roles, countries, industries }: { roles: { slug: string; title: string }[]; countries: { slug: string; name: string }[]; industries: { slug: string }[] }): KeywordRow[] {
  const rows: KeywordRow[] = genericKeywords.map(keyword => ({ keyword, group: "generic", page: "/" }));
  for (const role of roles) {
    for (const keyword of roleKeywords(role.title)) rows.push({ keyword, group: "role", page: `/workforce/${role.slug}` });
    for (const region of regions) for (const keyword of roleRegionKeywords(role.title, region)) rows.push({ keyword, group: "role-region", page: `/workforce/${role.slug}` });
  }
  for (const country of countries) for (const name of countrySearchNames(country.slug, country.name)) {
    for (const keyword of countryKeywords(name)) rows.push({ keyword, group: "country", page: `/countries/${country.slug}` });
    for (const role of roles) for (const keyword of roleCountryKeywords(role.title, name)) rows.push({ keyword, group: "role-country", page: `/countries/${country.slug}` });
  }
  for (const industry of industries) for (const term of industryTerms[industry.slug] ?? []) {
    for (const keyword of industryKeywords(term)) rows.push({ keyword, group: "industry", page: `/industries/${industry.slug}` });
    for (const country of countries) for (const keyword of industryCountryKeywords(term, countrySearchNames(country.slug, country.name)[0])) rows.push({ keyword, group: "industry-country", page: `/industries/${industry.slug}` });
  }
  return unique(rows);
}

/** The ~30 phrases one page targets in its keywords tag. */
export const pageKeywords = {
  role: (roleTitle: string, countries: string[]) => [...roleKeywords(roleTitle).slice(0, 12), ...countries.map(country => roleCountryKeywords(roleTitle, country)[0])],
  country: (country: string, roleTitles: string[]) => [...countryKeywords(country).slice(0, 12), ...roleTitles.map(role => roleCountryKeywords(role, country)[0])],
  industry: (slug: string) => (industryTerms[slug] ?? []).flatMap(term => industryKeywords(term).slice(0, 10)),
};
