"use client";

import Container from "@/components/layout/Container";
import { useState } from "react";
import { JSX } from "react";

import {
  BoxSeam,
  Database,
  Trash,
  HddNetwork,
  Cpu,
} from "react-bootstrap-icons";

interface Project {
  title: string;
  description: string;
  tags: string[];
  icon: JSX.Element;
}

const projects: Project[] = [
  {
    title: "Zaiko - SME Inventory System",
    description: "Developed a web-based inventory system for small businesses to manage stock and orders efficiently.",
    tags: ["Software Development", "Inventory", "UI/UX"],
    icon: <BoxSeam className="text-3xl" />,
  },
  {
    title: "E-Commerce Price Tracker",
    description: "Automated product price scraping from online stores for real-time competitive analysis.",
    tags: ["Web Scraping", "Data Collection", "Automation"],
    icon: <Database className="text-3xl" />,
  },
  {
    title: "Trashr - Smart Trash Bin",
    description: "Built an IoT-based waste management system with fill-level sensors and cloud data logging.",
    tags: ["IoT", "Hardware Integration"],
    icon: <Trash className="text-3xl" />,
  },
  {
    title: "Energy Monitoring System",
    description: "Implemented a real-time electricity usage monitoring dashboard with forecasting and anomaly detection.",
    tags: ["IoT", "Machine Learning", "Dashboard"],
    icon: <HddNetwork className="text-3xl" />,
  },
  {
    title: "Used Car Price Prediction",
    description: "Deployed a machine learning model via REST API to predict car prices based on features.",
    tags: ["ML Model", "API", "Web App"],
    icon: <Cpu className="text-3xl" />,
  },
];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;

  const visibleProjects = !showAll && isMobile ? projects.slice(0, 3) : projects;

  return (
    <Container className="py-8">
      <div className="mb-8">
        <span className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
          Portfolio
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
          Featured Projects
        </h2>
        <p className="text-gray-400">
          Explore real-world projects in AI, software, IoT, and data science.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProjects.map((project, idx) => (
          <div
            key={idx}
            className="group flex flex-col gap-3 bg-[#232325] rounded-sm px-6 py-5 shadow transition duration-200 hover:bg-[#c1ff72] hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4 text-[#c1ff72] group-hover:text-[#121212]">
              {project.icon}
              <h3 className="font-semibold text-lg text-[#f0ece2] group-hover:text-[#121212]">
                {project.title}
              </h3>
            </div>
            <p className="text-sm text-gray-400 group-hover:text-[#121212]">{project.description}</p>
            <div className="flex flex-wrap gap-2 mt-auto">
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
        ))}
      </div>

      {/* Show More toggle for mobile */}
      <div className="mt-6 flex justify-center sm:hidden">
        <button
          onClick={() => setShowAll(!showAll)}
          className="inline-flex items-center gap-2 bg-[#c1ff72] text-black font-medium px-5 py-2 rounded-sm shadow hover:bg-[#121212] hover:border border-[#c1ff72] hover:text-[#c1ff72] transition duration-200"
        >
          {showAll ? "Show Less" : "Show More"}
        </button>
      </div>
    </Container>
  );
}
