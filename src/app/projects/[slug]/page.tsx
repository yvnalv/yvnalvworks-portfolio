import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";

// Import all the dynamic components from /_content
const components: Record<string, ComponentType> = {
  "sparesync-inventory-system": dynamic(() => import("../_content/sparesync-inventory-system"), { ssr: false }),
  // Add more projects here
};

type ProjectDetailPageProps = {
  params: {
    slug: string;
  };
};

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const Component = components[params.slug];

  if (!Component) return notFound();

  return <Component />;
}
