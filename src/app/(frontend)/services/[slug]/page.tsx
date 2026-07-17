export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import { getBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { toCardItem } from "@/lib/projects";
import type { Service, Project } from "@/payload-types";

// TODO(M3): move to the `site-settings` global.
const EMAIL = "yvnalvworks@gmail.com";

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

const mailto = (subject?: string | null, body?: string | null) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject ?? "")}&body=${encodeURIComponent(
    body ?? "",
  )}`;

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getBySlug<Service>("services", slug);
  if (!service) return notFound();

  const href = mailto(service.inquirySubject, service.inquiryBody);

  const featured = (service.featuredProjects ?? [])
    .filter((p): p is Project => typeof p === "object" && p !== null)
    .map(toCardItem);

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      {/* Hero */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-5xl font-bold mb-2">{service.title}</h1>
        <p className="text-gray-300 leading-relaxed">{service.intro}</p>

        {service.tags && service.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {service.tags.map((t) => (
              <span
                key={t.id ?? t.tag}
                className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-3 py-1 rounded-sm"
              >
                {t.tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-4 mt-6">
          <a
            href={href}
            className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
          >
            {service.heroCtaLabel || "Discuss a project"}
          </a>
          <a
            href="#featured-projects"
            className="inline-block border border-[#c1ff72] text-[#c1ff72] hover:bg-[#c1ff72] hover:text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
          >
            See related projects
          </a>
        </div>
      </div>

      {/* Outcomes */}
      {service.outcomes && service.outcomes.length > 0 && (
        <section className="mb-10 mt-10">
          <h2 className="text-2xl font-semibold mb-3">Outcomes</h2>
          <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
            {service.outcomes.map((o) => (
              <li key={o.id ?? o.text}>{o.text}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Use cases */}
      {service.useCases && service.useCases.length > 0 && (
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">Common use cases</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.useCases.map((item) => (
              <div
                key={item.id ?? item.title}
                className="bg-[#232325] rounded-sm px-6 py-5 shadow border border-zinc-800"
              >
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Process */}
      {service.process && service.process.length > 0 && (
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">How I work</h2>
          <ol className="list-decimal list-inside text-gray-300 leading-relaxed space-y-2">
            {service.process.map((p) => (
              <li key={p.id ?? p.text}>{p.text}</li>
            ))}
          </ol>
        </section>
      )}

      {/* Deliverables */}
      {service.deliverables && service.deliverables.length > 0 && (
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">What you get</h2>
          <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
            {service.deliverables.map((d) => (
              <li key={d.id ?? d.text}>{d.text}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Featured / related projects */}
      <section id="featured-projects" className="mb-10 mt-14">
        <h2 className="text-2xl font-semibold mb-6">
          {service.projectsHeading || "Featured Projects"}
        </h2>

        {featured.length === 0 ? (
          <p className="text-gray-400">No related projects yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featured.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`}>
                <div className="group bg-[#232325] rounded-sm overflow-hidden shadow hover:shadow-[#c1ff72] hover:scale-[1.02] transition duration-200 flex flex-col h-full">
                  {project.image && (
                    <div className="relative w-full h-44">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:opacity-95 transition"
                      />
                    </div>
                  )}
                  <div className="p-5 flex flex-col gap-2 flex-grow">
                    <h3 className="text-white font-semibold text-lg group-hover:text-[#c1ff72] transition">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-2 py-1 rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto pt-3">
                      <span className="inline-block text-sm text-[#c1ff72] hover:text-white font-medium">
                        View Project →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-6">
          <Link
            href="/projects"
            className="inline-block text-sm text-[#c1ff72] hover:text-white font-medium"
          >
            Browse all projects →
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mt-14">
        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">
            {service.cta?.heading || "Ready to talk?"}
          </h2>
          {service.cta?.body && (
            <p className="text-gray-300 leading-relaxed mb-4">{service.cta.body}</p>
          )}

          {service.cta?.prepare && service.cta.prepare.length > 0 && (
            <>
              <p className="font-semibold mb-2">What to prepare</p>
              <ul className="list-disc list-inside space-y-1 text-gray-400 mb-4">
                {service.cta.prepare.map((p) => (
                  <li key={p.id ?? p.text}>{p.text}</li>
                ))}
              </ul>
            </>
          )}

          <a
            href={href}
            className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
          >
            Email me
          </a>
        </div>
      </section>
    </div>
  );
}
