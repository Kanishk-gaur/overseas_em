import { pageMetadata } from "@/lib/metadata";
import { services } from "@/data/services";
import { JsonLd, absoluteUrl, organizationRef } from "@/components/shared/json-ld";
import { ServicesPage } from "@/components/pages/directory-pages";
export const metadata = pageMetadata("Our Services", "Overseas manpower recruitment, skilled and technical recruitment, general workforce services and employer hiring support from India.", "/services");
const serviceList = { "@type": "ItemList", name: "Overseas recruitment services", url: absoluteUrl("/services/"), itemListElement: services.map((service, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "Service", name: service.title.en, description: service.description.en, serviceType: "Overseas manpower recruitment", provider: organizationRef, areaServed: "Worldwide" } })) };
export default function Page() { return <><JsonLd data={serviceList} /><ServicesPage /></>; }
