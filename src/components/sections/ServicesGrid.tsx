"use client";

import { useState, useEffect, type JSX } from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import {
  GraphUp,
  Database,
  Eye,
  CodeSlash,
  PersonLinesFill,
  Diagram3,
  Cpu,
  HddNetwork,
  LightningCharge,
} from "react-bootstrap-icons";

export type ServiceCard = {
  title: string;
  slug: string;
  description: string;
  icon: string | null;
};

// Maps a service's `icon` text field to a react-bootstrap icon (same set the
// /services index uses). Unknown/empty values simply render no icon.
const iconMap: Record<string, JSX.Element> = {
  GraphUp: <GraphUp className="text-[#c1ff72] text-3xl" />,
  Database: <Database className="text-[#c1ff72] text-3xl" />,
  Eye: <Eye className="text-[#c1ff72] text-3xl" />,
  CodeSlash: <CodeSlash className="text-[#c1ff72] text-3xl" />,
  PersonLinesFill: <PersonLinesFill className="text-[#c1ff72] text-3xl" />,
  Diagram3: <Diagram3 className="text-[#c1ff72] text-3xl" />,
  Cpu: <Cpu className="text-[#c1ff72] text-3xl" />,
  HddNetwork: <HddNetwork className="text-[#c1ff72] text-3xl" />,
  LightningCharge: <LightningCharge className="text-[#c1ff72] text-3xl" />,
};

export default function ServicesGrid({ items }: { items: ServiceCard[] }) {
  const [showAll, setShowAll] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsSmallScreen(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleServices = isSmallScreen && !showAll ? items.slice(0, 3) : items;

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
        {visibleServices.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            aria-label={`View service: ${service.title}`}
            className="group vercel-card-interactive flex flex-col gap-3 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3.5">
              {service.icon && iconMap[service.icon] ? (
                <div className="w-11 h-11 shrink-0 rounded-xl border border-white/[0.1] bg-surface-subtle vercel-art-grid grid place-items-center [&>svg]:text-xl">
                  {iconMap[service.icon]}
                </div>
              ) : null}
              <span className="font-semibold text-base text-white tracking-[-0.015em] group-hover:text-[#c1ff72] transition-colors">
                {service.title}
              </span>
            </div>
            <p className="text-sm text-foreground-secondary leading-relaxed">
              {service.description}
            </p>
          </Link>
        ))}
      </div>

      {isSmallScreen && items.length > 3 && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 bg-[#c1ff72] text-black font-medium px-5 py-2 rounded-sm shadow hover:bg-background hover:border border-[#c1ff72] hover:text-[#c1ff72] transition duration-200"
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
