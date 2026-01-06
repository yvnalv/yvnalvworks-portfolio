// components/sections/Services.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import { JSX } from "react";

import {
  GraphUp,
  Database,
  Eye,
  CodeSlash,
  PersonLinesFill,
} from "react-bootstrap-icons";

interface Service {
  title: string;
  icon: JSX.Element;
  slug: string;
  description: string;
}

const services: Service[] = [
  {
    title: "Data & Analytics",
    icon: <GraphUp className="text-[#c1ff72] text-3xl" />,
    slug: "data-analytics",
    description:
      "From raw data to clean datasets, insights, dashboards, and decision-ready metrics.",
  },
  {
    title: "AI Systems & Model Deployment",
    icon: <Database className="text-[#c1ff72] text-3xl" />,
    slug: "ai-systems",
    description:
      "Build and deploy machine learning models as usable APIs and products, not just notebooks.",
  },
  {
    title: "Computer Vision",
    icon: <Eye className="text-[#c1ff72] text-3xl" />,
    slug: "computer-vision",
    description:
      "Detection, classification, and measurement from images or video, optimized for real-world usage.",
  },
  {
    title: "Custom Software & Digital Transformation",
    icon: <CodeSlash className="text-[#c1ff72] text-3xl" />,
    slug: "custom-software",
    description:
      "Operational tools, dashboards, and systems that digitize workflows and improve performance.",
  },
  {
    title: "Consulting & Training",
    icon: <PersonLinesFill className="text-[#c1ff72] text-3xl" />,
    slug: "consulting-training",
    description:
      "Architecture reviews, technical guidance, and hands-on training for teams and individuals.",
  },
];

export default function Services() {
  const [showAll, setShowAll] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsSmallScreen(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleServices =
    isSmallScreen && !showAll ? services.slice(0, 3) : services;

  return (
    <Container className="pt-20">
      <div>
        <span className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
          What I Offer
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-8">
          What I Can Help You Build
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleServices.map((service, idx) => (
          <Link
            key={idx}
            href={`/services/${service.slug}`}
            aria-label={`View service: ${service.title}`}
            className="flex flex-col gap-2 bg-[#232325] rounded-sm px-6 py-5 shadow hover:shadow-[#c1ff72] transition-shadow hover:scale-[1.02] duration-200"
          >
            <div className="flex items-center gap-4">
              <div>{service.icon}</div>
              <span className="font-medium text-lg">{service.title}</span>
            </div>
            <p className="text-sm text-gray-400">{service.description}</p>
          </Link>
        ))}
      </div>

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
