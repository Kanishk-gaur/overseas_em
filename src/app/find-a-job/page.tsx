import { pageMetadata } from "@/lib/metadata";
import { candidateFaqs } from "@/data/candidate-guide";
import { JsonLd, faqPage } from "@/components/shared/json-ld";
import { CandidatePage } from "@/components/pages/candidate-page";
export const metadata = pageMetadata("Overseas Work: Candidate Preparation Guide", "Prepare for overseas work with a document checklist, CV and interview guidance, offer verification steps and 20 practical candidate FAQs.", "/find-a-job");
export default function Page() { return <><JsonLd data={faqPage(candidateFaqs.map(faq => ({ question: faq.question.en, answer: faq.answer.en })))} /><CandidatePage /></>; }
