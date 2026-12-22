import { pageMetadata } from "@/lib/metadata";
import { site } from "@/config/site";
import { faqs } from "@/data/faq";
import { JsonLd, faqPage } from "@/components/shared/json-ld";
import { HomePage } from "@/components/home/home-page";
export const metadata = pageMetadata(site.tagline, "At Aaroham Overseas, we define your workforce requirements, assess relevant Indian candidates and coordinate the steps towards mobilization.", "/");
export default function Page() { return <><JsonLd data={faqPage(faqs.map(faq => ({ question: faq.question.en, answer: faq.answer.en })))} /><HomePage /></>; }
