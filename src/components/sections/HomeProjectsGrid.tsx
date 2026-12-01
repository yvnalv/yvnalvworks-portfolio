"use client";

import { useState } from "react";
import ProjectCard from "@/components/cards/ProjectCard";
import type { ProjectCardItem } from "@/components/projects/ProjectsGrid";

/** Home page project grid, with the mobile "Show More" toggle. */
export default function HomeProjectsGrid({ items }: { items: ProjectCardItem[] }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((project, idx) => (
          <div
            key={project.slug}
            // Beyond the first 3, hide on mobile until "Show More" is pressed.
            className={!showAll && idx >= 3 ? "hidden sm:block" : undefined}
          >
            <ProjectCard project={project} index={idx} priority={idx === 0} />
          </div>
        ))}
      </div>

      {items.length > 3 && (
        <div className="mt-6 flex justify-center sm:hidden">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="btn-secondary"
          >
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>
      )}
    </>
  );
}
