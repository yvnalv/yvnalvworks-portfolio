export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

import Container from "@/components/layout/Container";
import ProjectCard from "@/components/cards/ProjectCard";
import { getBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { toCardItem } from "@/lib/projects";
import { getSiteSettings, buildMailto } from "@/lib/settings";
import type { Service, Project } from "@/payload-types";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getBySlug<Service>("services", slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.summary,
    seo: service.seo,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getBySlug<Service>("services", slug);
  if (!service) return notFound();

  const { contactEmail } = await getSiteSettings();
  const href = buildMailto(
    contactEmail,
    service.inquirySubject ?? undefined,
    service.inquiryBody ?? undefined,
  );

  const featured = (service.featuredProjects ?? [])
    .filter((p): p is Project => typeof p === "object" && p !== null)
    .map(toCardItem);

  return (
    <Container className="py-14 md:py-24">
      <div className="max-w-3xl mb-12">
        <div className="mb-4">
          <Link
            href="/services"
            className="inline-flex items-center min-h-[38px] px-3.5 rounded-lg bg-elevated hover:bg-surface-hover border border-line hover:border-line-strong text-sm text-ink transition-colors"
          >
            All Services
          </Link>
        </div>

        <h1 className="text-[clamp(2rem,4.6vw,3.3rem)] font-semibold tracking-[-0.04em] leading-[1.1] text-white mb-4">
          {service.title}
        </h1>
        <p className="text-ink-secondary leading-relaxed text-base">
          {service.intro}
        </p>

        {service.tags && service.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-5">
            {service.tags.map((t) => (
              <span
                key={t.id ?? t.tag}
                className="font-mono text-xs px-2.5 py-1 rounded-[5px] border border-line bg-elevated text-ink-secondary"
              >
                {t.tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-3 mt-7">
          <a
            href={href}
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-sm font-semibold transition-colors"
          >
            {service.heroCtaLabel || "Discuss a project"}
          </a>
          <a
            href="#featured-projects"
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-elevated hover:bg-surface-hover text-ink text-sm font-medium border border-line hover:border-line-strong transition-colors"
          >
            See related projects
          </a>
        </div>
      </div>

      {/* Outcomes */}
      {service.outcomes && service.outcomes.length > 0 && (
        <section className="mb-12 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white mb-3">
            Outcomes
          </h2>
          <ul className="list-disc pl-5 text-ink-secondary leading-relaxed space-y-2">
            {service.outcomes.map((o) => (
              <li key={o.id ?? o.text}>{o.text}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Use cases */}
      {service.useCases && service.useCases.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white mb-4">
            Common use cases
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.useCases.map((item) => (
              <div
                key={item.id ?? item.title}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <h3 className="font-semibold text-base text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Process */}
      {service.process && service.process.length > 0 && (
        <section className="mb-12 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white mb-3">
            How I work
          </h2>
          <ol className="list-decimal pl-5 text-ink-secondary leading-relaxed space-y-2">
            {service.process.map((p) => (
              <li key={p.id ?? p.text}>{p.text}</li>
            ))}
          </ol>
        </section>
      )}

      {/* Deliverables */}
      {service.deliverables && service.deliverables.length > 0 && (
        <section className="mb-12 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white mb-3">
            What you get
          </h2>
          <ul className="list-disc pl-5 text-ink-secondary leading-relaxed space-y-2">
            {service.deliverables.map((d) => (
              <li key={d.id ?? d.text}>{d.text}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Featured / related projects using unified Bezel ProjectCards */}
      <section id="featured-projects" className="mb-12 mt-14 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white">
            {service.projectsHeading || "Featured Projects"}
          </h2>
          <Link
            href="/projects"
            className="text-sm text-accent hover:text-accent-hover font-medium transition-colors"
          >
            Browse all projects
          </Link>
        </div>

        {featured.length === 0 ? (
          <p className="text-ink-secondary">No related projects yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </div>
        )}
      </section>

      {/* Final CTA */}
      <section className="mt-14">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white mb-2">
            {service.cta?.heading || "Ready to talk?"}
          </h2>
          {service.cta?.body && (
            <p className="text-ink-secondary leading-relaxed mb-4">
              {service.cta.body}
            </p>
          )}

          {service.cta?.prepare && service.cta.prepare.length > 0 && (
            <>
              <p className="font-semibold text-white mb-2 text-sm">
                What to prepare
              </p>
              <ul className="list-disc pl-5 space-y-1 text-ink-secondary text-sm mb-5">
                {service.cta.prepare.map((p) => (
                  <li key={p.id ?? p.text}>{p.text}</li>
                ))}
              </ul>
            </>
          )}

          <a
            href={href}
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-sm font-semibold transition-colors"
          >
            Email Me
          </a>
        </div>
      </section>
    </Container>
  );
}
