// Writes docs/keywords.csv: every keyword phrase from src/lib/keywords.ts, tagged with
// the page that should target it. A content-planning list, not page content.
// Run: npm run keywords
import { readFileSync, writeFileSync } from "node:fs";
import { loadTypeScript } from "./i18n-shared.mjs";

const { allKeywords } = await loadTypeScript("src/lib/keywords.ts");
const roles = JSON.parse(readFileSync("src/data/recruitment/workforce.json", "utf8")).workforce.map(role => ({ title: role.title, slug: role.slug ?? role.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") }));
const pairs = (file, field) => [...readFileSync(file, "utf8").matchAll(new RegExp(`slug: "([^"]+)", ${field}: l\\("([^"]+)"`, "g"))].map(([, slug, name]) => ({ slug, name }));
const countries = pairs("src/data/countries.ts", "name").filter(item => item.slug !== "other-destinations");
const industries = pairs("src/data/industries.ts", "title");

const rows = allKeywords({ roles, countries, industries });
const csv = (value) => /[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
writeFileSync("docs/keywords.csv", ["keyword,group,target_page", ...rows.map(row => [row.keyword, row.group, row.page === "/" ? "/" : row.page + "/"].map(csv).join(","))].join("\n") + "\n");
const groups = Object.entries(Object.groupBy(rows, row => row.group)).map(([group, items]) => `${group}: ${items.length}`).join(", ");
console.log(`docs/keywords.csv: ${rows.length} keywords (${groups}) from ${roles.length} roles, ${countries.length} countries, ${industries.length} industries`);
