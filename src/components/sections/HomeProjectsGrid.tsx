"use client";

import { useState } from "react";
import type { JSX } from "react";
import Link from "next/link";

import {
  BoxSeam,
  Cpu,
  Database,
  HddNetwork,
  Trash,
  Diagram3,
  Eye,
  LightningCharge,
} from "react-bootstrap-icons";
import type { ProjectCardItem } from "@/components/projects/ProjectsGrid";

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

/** Home page project grid, with the mobile "Show More" toggle. */
export default function HomeProjectsGrid({ items }: { items: ProjectCardItem[] }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((project, idx) => (
          <Link
            href={`/projects/${project.slug}`}
            key={project.slug}
            // Beyond the first 3, hide on mobile until "Show More" is pressed.
            className={!showAll && idx >= 3 ? "hidden sm:block" : undefined}
          >
            <div className="group flex flex-col gap-3 bg-surface border border-border-subtle rounded-sm px-6 py-5 shadow transition duration-200 hover:bg-[#c1ff72] hover:scale-[1.02] h-full">
              <div className="flex items-center gap-4 text-[#c1ff72] group-hover:text-black">
                {project.icon ? iconMap[project.icon] : null}
                <h3 className="font-semibold text-lg text-foreground group-hover:text-black">
                  {project.title}
                </h3>
              </div>
              <p className="text-sm text-foreground-secondary group-hover:text-black">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-[#c1ff72] bg-surface-subtle px-2 py-1 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {items.length > 3 && (
        <div className="mt-6 flex justify-center sm:hidden">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 bg-[#c1ff72] text-black font-medium px-5 py-2 rounded-sm shadow hover:bg-background hover:border border-[#c1ff72] hover:text-[#c1ff72] transition duration-200"
          >
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>
      )}
    </>
  );
}
