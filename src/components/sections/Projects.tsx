"use client";

import Container from "@/components/layout/Container";
import { useState } from "react";
import { JSX } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";

import {
  BoxSeam,
  Cpu,
  Database,
  HddNetwork,
  Trash,
  Diagram3,
  Eye,
  LightningCharge
} from "react-bootstrap-icons";

// map icon name to actual component
const iconMap: Record<string, JSX.Element> = {
  BoxSeam: <BoxSeam className="text-3xl" />,
  Cpu: <Cpu className="text-3xl" />,
  Database: <Database className="text-3xl" />,
  HddNetwork: <HddNetwork className="text-3xl" />,
  Trash: <Trash className="text-3xl" />,
  Diagram3: <Diagram3 className="text-3xl" />,
  Eye: <Eye className="text-3xl" />,
  LightningCharge: <LightningCharge className="text-3xl" />,
};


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
          Explore real-world projects in data science, software, IoT, computer vision and AI.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProjects.map((project, idx) => (
          <Link href={`/projects/${project.slug}`} key={idx}>
            <div
            key={idx}
            className="group flex flex-col gap-3 bg-[#232325] rounded-sm px-6 py-5 shadow transition duration-200 hover:bg-[#c1ff72] hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4 text-[#c1ff72] group-hover:text-[#121212]">
              {iconMap[project.icon]}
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
          </Link>
          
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
