import type { Project } from "@/payload-types";
import type { ProjectCardItem } from "@/components/projects/ProjectsGrid";
import { getPublished } from "@/lib/content";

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

/** A card guaranteed to have an image (service pages render one unconditionally). */
export type FeaturedProjectItem = Omit<ProjectCardItem, "image"> & { image: string };

/**
 * Published projects matching `slugs`, in site order (matching the previous
 * behaviour of filtering the hard-coded array). Used by the service pages.
 */
export async function getFeaturedProjects(
  slugs: string[],
): Promise<FeaturedProjectItem[]> {
  const projects = await getPublished<Project>("projects", { sort: "order" });
  return projects
    .filter((p) => slugs.includes(p.slug))
    .map(toCardItem)
    .filter((item): item is FeaturedProjectItem => item.image !== null);
}
