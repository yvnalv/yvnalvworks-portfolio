// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";

import { getBySlug } from "@/lib/content";
import RenderBlocks from "@/components/blocks/RenderBlocks";
import TableOfContents from "@/components/layout/TableOfContents";
import { buildMetadata } from "@/lib/metadata";
import type { TocItem } from "@/lib/toc";
import type { Project } from "@/payload-types";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getBySlug<Project>("projects", slug);
  if (!project) return {};

  return buildMetadata({
    title: project.title,
    description: project.description,
    image: project.coverImage,
    seo: project.seo,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getBySlug<Project>("projects", slug);

  if (!project) return notFound();

  const cover =
    project.coverImage && typeof project.coverImage !== "number"
      ? project.coverImage
      : null;

  const sectionHeadings: TocItem[] = (project.sections ?? [])
    .map((block, idx): TocItem | null => {
      const heading = "heading" in block ? block.heading : null;
      return heading
        ? { id: `section-${idx}`, label: heading, level: 2 }
        : null;
    })
    .filter((item): item is TocItem => item !== null);

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      <h1 className="text-3xl md:text-5xl font-bold mb-4">{project.title}</h1>

      {project.tags && project.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((t) => (
            <span
              key={t.id ?? t.tag}
              className="text-xs font-medium text-[#c1ff72] bg-surface-subtle px-3 py-1 rounded-sm"
            >
              {t.tag}
            </span>
          ))}
        </div>
      )}

      {cover?.url && (
        <div className="vercel-bezel-static vercel-bezel-lime p-2.5 rounded-[20px] mb-12">
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-surface border border-white/[0.08]">
            <Image
              src={cover.url}
              alt={cover.alt || project.title}
              width={1200}
              height={675}
              priority
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {sectionHeadings.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-[210px_minmax(0,1fr)] gap-8 lg:gap-12">
          <TableOfContents items={sectionHeadings} />
          <div className="min-w-0">
            <RenderBlocks blocks={project.sections} />
          </div>
        </div>
      ) : (
        <RenderBlocks blocks={project.sections} />
      )}
    </div>
  );
}
