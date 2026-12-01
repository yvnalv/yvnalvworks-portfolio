"use client";

import { useState } from "react";
import type { JSX } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  BoxSeam,
  Database,
  Trash,
  HddNetwork,
  Cpu,
  Eye,
  LightningCharge,
  Diagram3,
} from "react-bootstrap-icons";

export type ProjectCardItem = {
  slug: string;
  title: string;
  description: string;
  image: string | null;
  icon: string | null;
  tags: string[];
};

// Icon name (from the CMS) -> component.
const iconMap: Record<string, JSX.Element> = {
  BoxSeam: <BoxSeam className="text-3xl" />,
  Cpu: <Cpu className="text-3xl" />,
  Database: <Database className="text-3xl" />,
  HddNetwork: <HddNetwork className="text-3xl" />,
  Trash: <Trash className="text-3xl" />,
  Eye: <Eye className="text-3xl" />,
  LightningCharge: <LightningCharge className="text-3xl" />,
  Diagram3: <Diagram3 className="text-3xl" />,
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
        {visible.map((project) => (
          <Link href={`/projects/${project.slug}`} key={project.slug}>
            <div className="group flex flex-col gap-3 bg-surface border border-border-subtle rounded-sm overflow-hidden shadow transition duration-200 hover:bg-[#c1ff72] hover:scale-[1.02] h-full">
              {project.image && (
                <Image
                  src={project.image}
                  alt={project.title}
                  width={800}
                  height={400}
                  className="w-full h-44 object-cover"
                />
              )}

              <div className="flex items-center text-[#c1ff72] gap-4 px-6 pt-4 group-hover:text-black">
                {project.icon ? iconMap[project.icon] : null}
                <h3 className="text-white font-semibold text-lg group-hover:text-black">
                  {project.title}
                </h3>
              </div>

              <p className="text-sm text-foreground-secondary px-6 group-hover:text-black">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto px-6 pb-4">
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
