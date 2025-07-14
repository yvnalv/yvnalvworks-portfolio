// app/projects/[slug]/page.tsx
import { notFound } from "next/navigation";
import { Metadata } from "next";
import SpareSync from "../_content/sparesync-inventory-system";

const components: Record<string, React.FC> = {
  "sparesync-inventory-system": SpareSync,
};

export async function generateStaticParams() {
  return Object.keys(components).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return {
    title: params.slug.replace(/-/g, " ").toUpperCase(),
    description: `Case study for ${params.slug}`,
  };
}

// 🔥 Do NOT use async here
export default function Page({ params }: { params: { slug: string } }) {
  const Component = components[params.slug];

  if (!Component) return notFound();

  return <Component />;
}
