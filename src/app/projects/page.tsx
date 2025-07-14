"use client";

import { useState } from "react";
import { JSX } from "react";
import Container from "@/components/layout/Container";
import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/cards/ProjectCard";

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


const ITEMS_PER_PAGE = 6;

export default function ProjectsPage() {
  const [page, setPage] = useState(1);

  const start = (page - 1) * ITEMS_PER_PAGE;
  const visibleProjects = projects.slice(start, start + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);

  return (
    <Container className="py-30 md:pt-40 pb-20">
      <div className="mb-10 max-w-3xl">
        <span className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
            Portfolio
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
            Solutions We've Built for Real-World Impact
        </h2>
        <p className="text-gray-400 leading-relaxed">
            These projects reflect our commitment to solving real business challenges using data, technology, and design.
            From predictive analytics and IoT systems to AI-driven automation, each solution was crafted with care and collaboration.
            Explore how we turn ideas into scalable products that drive measurable value.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {visibleProjects.map((project, idx) => (
        
        <Link href={`/projects/${project.slug}`} key={idx}>
            <div
            key={idx}
            className="group flex flex-col gap-3 bg-[#232325] rounded-sm overflow-hidden shadow transition duration-200 hover:bg-[#c1ff72] hover:scale-[1.02]"
          >
            <Image
              src={project.image}
              alt={project.title}
              width={800}
              height={400}
              className="w-full h-44 object-cover"
            />

            <div className="flex items-center gap-4 px-6 pt-4 group-hover:text-[#121212]">
              {project.icon}
              <h3 className="text-white font-semibold text-lg group-hover:text-[#121212]">
                {project.title}
              </h3>
            </div>
            <p className="text-sm text-gray-400 px-6 group-hover:text-[#121212]">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto px-6 pb-4">
              {project.tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-2 py-1 rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Link>
          
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-4 py-2 rounded-sm border ${
                page === i + 1
                  ? "bg-teal-500 text-black"
                  : "text-gray-300 border-gray-600 hover:bg-gray-700"
              } transition`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </Container>
  );
}
