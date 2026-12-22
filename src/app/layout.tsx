import type { Metadata } from "next";
import { Manrope, Inter, Noto_Sans_Devanagari } from "next/font/google";
import { site } from "@/config/site";
import { LocaleProvider } from "@/components/shared/locale-provider";
import { LocaleMetadata } from "@/components/shared/locale-metadata";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/shared/json-ld";
import "./globals.css";
import "./editorial.css";
import "./recruitment.css";
import "./studio.css";
import "./employers.css";
import "./polish.css";
import "./multilingual.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-hindi", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.brandName} | ${site.tagline}`, template: `%s | ${site.brandName}` },
  description: "We help overseas employers recruit from India, aligning candidate sourcing, technical assessment and mobilization with their workforce requirements.",
  openGraph: { type: "website", siteName: site.brandName, url: "/", locale: "en_IN", images: [{ url: "/images/hero-workshop.webp", width: 1448, height: 1086, alt: "Indian skilled manufacturing professionals at work" }] },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const sameAs = Object.values(site.social).filter(Boolean);
  const organization = { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.brandName, legalName: site.legalName, url: `${site.url}/`, logo: `${site.url}/icon.svg`, address: { "@type": "PostalAddress", ...site.contact.postalAddress }, slogan: site.tagline, ...(site.contact.email ? { email: site.contact.email } : {}), ...(site.contact.phone ? { telephone: site.contact.phone } : {}), ...(sameAs.length ? { sameAs } : {}) };
  const website = { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.brandName, url: `${site.url}/`, inLanguage: "en", publisher: { "@id": `${site.url}/#organization` } };
  return <html lang="en" dir="ltr" data-scroll-behavior="smooth" className={`${manrope.variable} ${inter.variable} ${devanagari.variable}`}><body id="top"><JsonLd data={{ "@graph": [organization, website] }} /><LocaleProvider><LocaleMetadata /><Header /><main id="main" tabIndex={-1}>{children}</main><Footer /></LocaleProvider></body></html>;
}
