"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import { JSX } from "react";


import {
  GraphUp,
  Cpu,
  CodeSlash,
  Database,
  HddNetwork,
  Eye,
} from "react-bootstrap-icons";

interface Service {
  title: string;
  icon: JSX.Element;
  slug: string;
  description: string;
}

const services: Service[] = [
  {
    title: "Data Collection",
    icon: <GraphUp className="text-[#c1ff72] text-3xl" />,
    slug: "data-collection",
    description:
      "Collect data from various sources like APIs, sensors, and websites to build rich, structured datasets.",
  },
  {
    title: "Data Preprocessing",
    icon: <Cpu className="text-[#c1ff72] text-3xl" />,
    slug: "data-preprocessing",
    description:
      "Clean, normalize, and transform raw data into a usable format for analysis and modeling.",
  },
  {
    title: "Data Analysis",
    icon: <CodeSlash className="text-[#c1ff72] text-3xl" />,
    slug: "data-analysis",
    description:
      "Explore and interpret data using statistics, dashboards, and storytelling to uncover key insights.",
  },
  {
    title: "Machine Learning & AI",
    icon: <Database className="text-[#c1ff72] text-3xl" />,
    slug: "machine-learning-ai",
    description:
      "Design and implement predictive models and intelligent systems to automate decision-making.",
  },
  {
    title: "Deployment & APIs",
    icon: <HddNetwork className="text-[#c1ff72] text-3xl" />,
    slug: "deployment-apis",
    description:
      "Deploy machine learning models or applications via REST APIs or cloud infrastructure for real-time access.",
  },
  {
    title: "Computer Vision",
    icon: <Eye className="text-[#c1ff72] text-3xl" />,
    slug: "computer-vision",
    description:
      "Build systems to process images or video using AI for tasks like detection, recognition, and classification.",
  },
  {
    title: "Software Development",
    icon: <CodeSlash className="text-[#c1ff72] text-3xl" />,
    slug: "custom-software",
    description:
      "Develop tailored web or desktop applications that solve business problems.",
  },
  {
    title: "Consulting & Training",
    icon: <GraphUp className="text-[#c1ff72] text-3xl" />,
    slug: "consulting-training",
    description:
      "Provide strategic data consulting or deliver hands-on workshops and training for teams and individuals.",
  },
];

export default function Services() {
  const [showAll, setShowAll] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 640); // sm breakpoint
    };

    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleServices =
    isSmallScreen && !showAll ? services.slice(0, 3) : services;

  return (
    <Container>
      <div>
        <span className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
          Features
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-8">
          Our Services
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleServices.map((service, idx) => (
          <Link
            key={idx}
            href={`/projects?category=${service.slug}`}
            aria-label={`View projects for ${service.title}`}
            className="flex flex-col gap-2 bg-[#232325] rounded-sm px-6 py-5 shadow hover:shadow-teal-500/20 transition-shadow hover:scale-[1.02] duration-200"
          >
            <div className="flex items-center gap-4">
              <div>{service.icon}</div>
              <span className="font-medium text-lg">
                {service.title}
              </span>
            </div>
            <p className="text-sm text-gray-400">{service.description}</p>
          </Link>
        ))}
      </div>

      {/* Show More / Show Less toggle only on small screens */}
      {isSmallScreen && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 bg-[#c1ff72] text-black font-medium px-5 py-2 rounded-sm shadow hover:bg-[#121212] hover:border border-[#c1ff72] hover:text-[#c1ff72] transition duration-200"
          >
            {showAll ? "Show Less" : "Show More"}
            {showAll ? (
              <HiChevronUp className="w-5 h-5" />
            ) : (
              <HiChevronDown className="w-5 h-5" />
            )}
          </button>
        </div>
      )}
    </Container>
  );
}
