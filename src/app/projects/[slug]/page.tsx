import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import { ComponentType } from "react";

// Define your slug-to-component mapping
const components: Record<string, ComponentType> = {
  "sparesync-inventory-system": dynamic(() => import("../_content/sparesync-inventory-system")),
};

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const Component = components[params.slug];

  if (!Component) return notFound();

  return <Component />;
}
