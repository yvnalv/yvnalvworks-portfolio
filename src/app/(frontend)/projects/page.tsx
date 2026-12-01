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
    <Container className="py-30 md:pt-40 pb-20">
      <div className="mb-10 max-w-12xl">
        <span className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
          Portfolio
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
          Solutions We have Built for Real-World Impact
        </h2>
        <p className="text-gray-400 leading-relaxed">
          These projects reflect our commitment to solving real business challenges using data, technology, and design.
          From predictive analytics and IoT systems to AI-driven automation, each solution was crafted with care and collaboration.
          Explore how we turn ideas into scalable products that drive measurable value.
        </p>
      </div>

      <ProjectsGrid items={items} />
    </Container>
  );
}
