import type { Project } from "@/payload-types";
import type { ProjectCardItem } from "@/components/projects/ProjectsGrid";

/**
 * Flatten a CMS Project into the plain shape the card grid needs.
 * Shared by the projects page and the home page section.
 */
export function toCardItem(project: Project): ProjectCardItem {
  const cover =
    project.coverImage && typeof project.coverImage !== "number"
      ? project.coverImage
      : null;

  return {
    slug: project.slug,
    // The grid uses the shorter card title when one is set.
    title: project.cardTitle || project.title,
    description: project.description,
    image: cover?.url ?? null,
    icon: project.icon ?? null,
    tags: (project.tags ?? []).map((t) => t.tag),
  };
}
