"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/cards/ProjectCard";
import type { ProjectCardItem } from "@/components/projects/ProjectsGrid";

const FILTER_BUCKETS = [
  { id: "all", label: "All" },
  {
    id: "vision",
    label: "Computer Vision",
    match: ["computer vision", "yolo", "edge ai", "opencv"],
  },
  {
    id: "ml",
    label: "ML & Data",
    match: ["machine learning", "data", "bioinformatics", "forecasting", "scraping", "price"],
  },
  {
    id: "systems",
    label: "IoT & Software",
    match: ["iot", "monitoring", "inventory", "full-stack", "next.js", "fastapi", "production"],
  },
] as const;

export default function HomeProjectsGrid({ items }: { items: ProjectCardItem[] }) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    if (activeFilter === "all") return items;
    const bucket = FILTER_BUCKETS.find((b) => b.id === activeFilter);
    if (!bucket || !("match" in bucket)) return items;
    return items.filter((item) => {
      const hay = `${item.title} ${item.description} ${item.tags.join(" ")}`.toLowerCase();
      return bucket.match.some((kw) => hay.includes(kw));
    });
  }, [items, activeFilter]);

  const visible = showAll ? filtered : filtered.slice(0, 4);

  return (
    <div className="mt-7">
      <div
        role="group"
        aria-label="Filter projects by domain"
        className="inline-flex flex-wrap gap-1 p-1.5 md:p-1 rounded-2xl md:rounded-full border border-line bg-surface mb-6 max-w-full"
      >
        {FILTER_BUCKETS.map((b) => {
          const active = activeFilter === b.id;
          return (
            <button
              key={b.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setActiveFilter(b.id);
                setShowAll(false);
              }}
              className={`min-h-[34px] px-3.5 rounded-full text-[0.82rem] transition-colors ${
                active
                  ? "bg-accent text-accent-ink font-semibold"
                  : "text-ink-secondary hover:text-white"
              }`}
            >
              {b.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div
          role="status"
          className="py-12 px-6 rounded-2xl border border-line bg-surface text-center flex flex-col items-center gap-3"
        >
          <h3 className="text-base font-semibold text-white">
            No projects match this filter
          </h3>
          <p className="text-sm text-ink-secondary max-w-[44ch]">
            No published projects are currently tagged in this category. Reset the filter to view all shipped work.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            className="min-h-[44px] px-5 rounded-lg bg-elevated hover:bg-surface-hover border border-line text-sm text-ink font-medium transition-colors"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {visible.map((project, idx) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={idx}
                priority={idx === 0}
              />
            ))}
          </div>

          {filtered.length > 4 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="min-h-[44px] px-6 rounded-full bg-elevated hover:bg-surface-hover border border-line hover:border-line-strong text-sm font-medium text-ink transition-colors"
              >
                {showAll
                  ? "Show Fewer Projects"
                  : `Show All ${filtered.length} Projects`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
