import { notFound } from "next/navigation";
import { JSX } from "react";
import Image from "next/image";// move the data to /data/projects.ts for reuse

interface Props {
  params: { slug: string };
}

import {
  BoxSeam,
  Database,
  Trash,
  HddNetwork,
  Cpu,
} from "react-bootstrap-icons";

interface Project {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  icon: JSX.Element;
  image: string;
}


const projects: Project[] = [
  {
    title: "Zaiko - SME Inventory System",
    slug: "zaiko-inventory-system",
    description: "Developed a web-based inventory system for small businesses to manage stock and orders efficiently.",
    tags: ["Software Development", "Inventory", "UI/UX"],
    icon: <BoxSeam className="text-3xl" />,
    image: "/images/projects/zaiko.png",
  },
  {
    title: "E-Commerce Price Tracker",
    slug: "price-tracker",
    description: "Automated product price scraping from online stores for real-time competitive analysis.",
    tags: ["Web Scraping", "Data Collection", "Automation"],
    icon: <Database className="text-3xl" />,
    image: "/images/projects/price-tracker.jpg",
  },
  {
    title: "Trashr - Smart Trash Bin",
    slug: "trashr-smart-trash-bin",
    description: "Built an IoT-based waste management system with fill-level sensors and cloud data logging.",
    tags: ["IoT", "Hardware Integration"],
    icon: <Trash className="text-3xl" />,
    image: "/images/projects/trasher.jpg",
  },
  {
    title: "Energy Monitoring System",
    slug: "energy-monitoring",
    description: "Implemented a real-time electricity usage monitoring dashboard with forecasting and anomaly detection.",
    tags: ["IoT", "Machine Learning", "Dashboard"],
    icon: <HddNetwork className="text-3xl" />,
    image: "/images/projects/energy-monitoring.png",
  },
  {
    title: "Used Car Price Prediction",
    slug: "car-price-prediction",
    description: "Deployed a machine learning model via REST API to predict car prices based on features.",
    tags: ["ML Model", "API", "Web App"],
    icon: <Cpu className="text-3xl" />,
    image: "/images/projects/car-price.jpg",
  },
];

export default function ProjectDetail({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) return notFound();

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      <h1 className="text-3xl md:text-5xl font-bold mb-6">{project.title}</h1>
      <Image
        src={project.image}
        alt={project.title}
        width={1200}
        height={600}
        className="rounded mb-6 object-cover w-full"
      />
      <p className="text-gray-300 text-lg mb-6">{project.description}</p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag, i) => (
          <span
            key={i}
            className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-3 py-1 rounded-sm"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
