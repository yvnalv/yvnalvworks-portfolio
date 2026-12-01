import Link from "next/link";
import Container from "@/components/layout/Container";
import HomeProjectsGrid from "@/components/sections/HomeProjectsGrid";
import { getPublished } from "@/lib/content";
import { toCardItem } from "@/lib/projects";
import type { Project } from "@/payload-types";

export default async function Projects() {
  const projects = await getPublished<Project>("projects", { sort: "order" });
  const items = projects.map(toCardItem);

  return (
    <Container id="projects-section" className="py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-[clamp(1.65rem,3.6vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-white">
            Selected projects shipped.
          </h2>
          <p className="mt-3.5 max-w-[52ch] text-ink-secondary text-[0.98rem] leading-relaxed">
            Real systems built for visual quality control, telemetry monitoring, bioinformatics, and inventory operations.
          </p>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-elevated hover:bg-surface-hover text-ink text-sm font-medium border border-line hover:border-line-strong transition-colors"
        >
          All Projects
        </Link>
      </div>

      <HomeProjectsGrid items={items} />
    </Container>
  );
}
