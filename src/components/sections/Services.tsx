// components/sections/Services.tsx
// Server component: the home "What I Offer" teaser reads the same `services`
// collection as the /services index (top items by order), so it can no longer
// drift from the CMS. The mobile show-more toggle lives in ServicesGrid.
import { getPublished } from "@/lib/content";
import type { Service } from "@/payload-types";
import ServicesGrid, { type ServiceCard } from "@/components/sections/ServicesGrid";

export default async function Services() {
  const services = await getPublished<Service>("services", { sort: "order", limit: 5 });

  const items: ServiceCard[] = services.map((s) => ({
    title: s.title,
    slug: s.slug,
    description: s.summary,
    icon: s.icon ?? null,
  }));

  return <ServicesGrid items={items} />;
}
