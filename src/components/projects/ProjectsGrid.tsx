"use client";

import { useState } from "react";
import ProjectCard from "@/components/cards/ProjectCard";

export type ProjectCardItem = {
  slug: string;
  title: string;
  description: string;
  image: string | null;
  icon: string | null;
  tags: string[];
};

const ITEMS_PER_PAGE = 6;

export default function ProjectsGrid({ items }: { items: ProjectCardItem[] }) {
  const [page, setPage] = useState(1);

  const start = (page - 1) * ITEMS_PER_PAGE;
  const visible = items.slice(start, start + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {visible.map((project, idx) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={start + idx}
            priority={idx === 0}
          />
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
                  ? "bg-[#c1ff72] text-black border-[#c1ff72]"
                  : "bg-surface text-foreground-secondary border-border-subtle hover:bg-surface-hover"
              } transition`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
