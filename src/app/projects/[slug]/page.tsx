import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import { ComponentType } from "react";

interface PageProps {
  params: {
    slug: string;
  };
}

const components: Record<string, ComponentType> = {
  "sparesync-inventory-system": dynamic(() => import("../_content/sparesync-inventory-system")),
};

export default function ProjectDetail({ params }: PageProps) {
  const Component = components[params.slug];

  if (!Component) return notFound();

  return <Component />;
}
