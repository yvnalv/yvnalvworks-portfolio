// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import Container from "@/components/layout/Container";
import RenderBlocks from "@/components/blocks/RenderBlocks";
import { getBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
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

  const sectionHeadings = (project.sections ?? [])
    .map((block, idx) => {
      const heading = "heading" in block ? block.heading : null;
      return heading ? { id: `section-${idx}`, label: heading } : null;
    })
    .filter((x): x is { id: string; label: string } => x !== null);

  return (
    <Container className="py-14 md:py-24">
      <div className="grid gap-3.5 mb-8">
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center min-h-[38px] px-3.5 rounded-lg bg-elevated hover:bg-surface-hover border border-line hover:border-line-strong text-sm text-ink transition-colors"
          >
            Back to Projects
          </Link>
        </div>

        <span className="font-mono text-xs text-ink-muted">
          Case Study / {project.slug}
        </span>

        <h1 className="text-[clamp(2rem,4.6vw,3.3rem)] font-semibold tracking-[-0.04em] leading-[1.1] text-white">
          {project.title}
        </h1>

        <p className="text-ink-secondary text-base leading-relaxed max-w-[64ch]">
          {project.description}
        </p>

        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((t) => (
              <span
                key={t.id ?? t.tag}
                className="font-mono text-xs px-2.5 py-1 rounded-[5px] border border-line bg-elevated text-ink-secondary"
              >
                {t.tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {cover?.url && (
        <div className="bezel-card-static bezel-tint-lime p-3 rounded-[20px] mb-12">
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

      <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,1fr)] gap-8 lg:gap-12">
        {sectionHeadings.length > 0 && (
          <aside className="hidden lg:block sticky top-24 self-start" aria-label="Case study sections">
            <span className="font-mono text-xs text-ink-muted">On this page</span>
            <ul className="mt-3 border-l border-line space-y-1">
              {sectionHeadings.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block py-1.5 pl-3.5 text-sm text-ink-muted hover:text-white border-l-2 border-transparent hover:border-accent -ml-px transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}

        <div className="min-w-0 max-w-[68ch] w-full">
          <RenderBlocks blocks={project.sections} />
        </div>
      </div>
    </Container>
  );
}
