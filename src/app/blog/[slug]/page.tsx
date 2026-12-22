import { notFound } from "next/navigation";
import recruitmentData1 from "@/data/recruitment/blog.json";
import { blogImages } from "@/data/recruitment";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, absoluteUrl, breadcrumbs, organizationRef } from "@/components/shared/json-ld";
import { ArticlePage } from "@/components/pages/resources-pages";

const { posts } = recruitmentData1;

export const dynamicParams = false;
export function generateStaticParams() { return posts.map(post => ({ slug: post.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find(item => item.slug === slug);
  if (!post) notFound();
  const metadata = pageMetadata(post.title, post.excerpt, "/blog/" + post.slug);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" as const, publishedTime: post.date, images: [{ url: "/images/recruitment/blog/webp/" + blogImages[post.slug] + ".webp", alt: post.title }] } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find(item => item.slug === slug);
  if (!post) notFound();
  const url = absoluteUrl(`/blog/${post.slug}/`);
  const article = { "@type": "BlogPosting", headline: post.title, description: post.excerpt, datePublished: post.date, dateModified: post.reviewedDate || post.date, image: absoluteUrl("/images/recruitment/blog/webp/" + blogImages[post.slug] + ".webp"), articleSection: post.category, inLanguage: "en", mainEntityOfPage: url, url, author: organizationRef, publisher: organizationRef };
  return <><JsonLd data={{ "@graph": [article, breadcrumbs([["Insights & Guides", "/blog"], [post.title, `/blog/${post.slug}`]])] }} /><ArticlePage slug={slug} /></>;
}
