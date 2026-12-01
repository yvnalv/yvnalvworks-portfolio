"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/cards/ProjectCard";

export type ProjectCardItem = {
  slug: string;
  title: string;
  description: string;
  image: string | null;
  icon: string | null;
  tags: string[];
};

const ITEMS_PER_PAGE = 8;

export default function ProjectsGrid({ items }: { items: ProjectCardItem[] }) {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [page, setPage] = useState(1);

  const topTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      for (const tag of item.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [
      "All",
      ...[...counts.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([tag]) => tag),
    ];
  }, [items]);

  const filtered = useMemo(() => {
    if (selectedTag === "All") return items;
    return items.filter((item) => item.tags.includes(selectedTag));
  }, [items, selectedTag]);

  const start = (page - 1) * ITEMS_PER_PAGE;
  const visible = filtered.slice(start, start + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  return (
    <div>
      {topTags.length > 1 && (
        <div
          role="group"
          aria-label="Filter projects by tag"
          className="inline-flex flex-wrap gap-1 p-1.5 md:p-1 rounded-2xl md:rounded-full border border-line bg-surface mb-8 max-w-full"
        >
          {topTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedTag(tag);
                  setPage(1);
                }}
                className={`min-h-[34px] px-3.5 rounded-full text-[0.82rem] transition-colors ${
                  active
                    ? "bg-accent text-accent-ink font-semibold"
                    : "text-ink-secondary hover:text-white"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      )}

      {visible.length === 0 ? (
        <div
          role="status"
          className="py-12 px-6 rounded-2xl border border-line bg-surface text-center flex flex-col items-center gap-3"
        >
          <h3 className="text-base font-semibold text-white">
            No projects found for {selectedTag}
          </h3>
          <p className="text-sm text-ink-secondary max-w-[44ch]">
            Reset the tag filter to view all published projects.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTag("All");
              setPage(1);
            }}
            className="min-h-[44px] px-5 rounded-lg bg-elevated hover:bg-surface-hover border border-line text-sm text-ink font-medium"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {visible.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={start + idx}
              priority={idx < 3}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setPage(num)}
              aria-current={page === num ? "page" : undefined}
              className={`min-w-[44px] min-h-[44px] px-3.5 rounded-lg border text-sm font-mono transition-colors ${
                page === num
                  ? "bg-accent text-accent-ink border-accent font-semibold"
                  : "text-ink-secondary border-line bg-surface hover:border-line-strong hover:text-ink"
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
