// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

import Container from "@/components/layout/Container";
import ProjectsGrid, {
  type ProjectCardItem,
} from "@/components/projects/ProjectsGrid";
import { getPublished } from "@/lib/content";
import { toCardItem } from "@/lib/projects";
import type { Project } from "@/payload-types";

export default async function ProjectsPage() {
  const projects = await getPublished<Project>("projects", { sort: "order" });
  const items: ProjectCardItem[] = projects.map(toCardItem);

  return (
    <Container className="py-16 md:py-24">
      <div className="mb-10 max-w-3xl">
        <span className="font-mono text-xs text-ink-muted">
          Portfolio / Selected Work
        </span>
        <h1 className="text-[clamp(2rem,4.6vw,3.2rem)] font-semibold tracking-[-0.04em] leading-[1.1] text-white mt-2 mb-4">
          Solutions built for real-world impact.
        </h1>
        <p className="text-ink-secondary leading-relaxed text-[0.98rem]">
          Projects spanning predictive analytics, edge computer vision, IoT monitoring, and full-stack software built for reliability and measurable outcomes.
        </p>
      </div>

      <ProjectsGrid items={items} />
    </Container>
  );
}
