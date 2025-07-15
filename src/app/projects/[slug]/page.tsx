// app/projects/[slug]/page.tsx
import { notFound } from "next/navigation";
import SpareSync from "../_content/sparesync";
import { projects } from '@/data/projects';

type Props = {
  params: Promise<{ slug: string }>;
};

const components: Record<string, React.FC> = {
  "sparesync": SpareSync,
};

export async function generateStaticParams() {
  return Object.keys(components).map((slug) => ({ slug }));
}

// Do NOT use async here
export default async  function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  const Component = components[slug];

  if (!project) return notFound();

  if (!Component) return notFound();

  return <Component />;
}
