// app/projects/[slug]/page.tsx
import { notFound } from "next/navigation";
import SpareSync from "../_content/sparesync";
import Volto from "../_content/volto";
import Trashr from "../_content/trashr";
import CarPricePrediction from "../_content/carprice";
import { projects } from '@/data/projects';
import type { Metadata } from "next";
import PriceTracker from "../_content/pricetracker";
import GenomeVisualization from "../_content/genomeviz";
import Prodigy from "../_content/prodigy";
import VialVision from "../_content/vialvision";

type Props = {
  params: Promise<{ slug: string }>;
};

const components: Record<string, React.FC> = {
  "sparesync": SpareSync,
  "volto": Volto,
  "trashr": Trashr,
  "car-price-prediction": CarPricePrediction,
  "price-tracker": PriceTracker,
  "genome-visualization": GenomeVisualization,
  "prodigy": Prodigy,
  "vialvision": VialVision,
};

export async function generateStaticParams() {
  return Object.keys(components).map((slug) => ({ slug }));
}

// SEO metadata generation
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

// Must remain async
export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  const Component = components[slug];

  if (!project || !Component) return notFound();

  return <Component />;
}
