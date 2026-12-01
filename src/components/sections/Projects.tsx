import Container from "@/components/layout/Container";
import HomeProjectsGrid from "@/components/sections/HomeProjectsGrid";
import { getPublished } from "@/lib/content";
import { toCardItem } from "@/lib/projects";
import type { Project } from "@/payload-types";

export default async function Projects() {
  const projects = await getPublished<Project>("projects", { sort: "order" });
  const items = projects.map(toCardItem);

  return (
    <Container className="py-8">
      <div className="mb-8">
        <span className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
          Portfolio
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
          Featured Projects
        </h2>
        <p className="text-gray-400">
          Explore real-world projects in data science, software, IoT, computer vision and AI.
        </p>
      </div>

      <HomeProjectsGrid items={items} />
    </Container>
  );
}
