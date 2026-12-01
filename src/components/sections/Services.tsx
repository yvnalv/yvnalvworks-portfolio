import { getPublished } from "@/lib/content";
import type { Service } from "@/payload-types";
import ServicesGrid, { type ServiceCard } from "@/components/sections/ServicesGrid";

export default async function Services() {
  const services = await getPublished<Service>("services", {
    sort: "order",
    limit: 4,
  });

  const items: ServiceCard[] = services.map((s) => ({
    title: s.title,
    slug: s.slug,
    description: s.summary,
    icon: s.icon ?? null,
    tags: (s.tags ?? []).map((t) => t.tag),
  }));

  return <ServicesGrid items={items} />;
}
