export const dynamic = "force-dynamic";

import Link from "next/link";
import Container from "@/components/layout/Container";
import { getPublished } from "@/lib/content";
import { getSiteSettings, buildMailto } from "@/lib/settings";
import type { Service } from "@/payload-types";

export default async function ServicesIndexPage() {
  const services = await getPublished<Service>("services", { sort: "order" });
  const { contactEmail, servicesPage } = await getSiteSettings();

  const mailto = buildMailto(
    contactEmail,
    servicesPage.mailtoSubject,
    servicesPage.mailtoBody,
  );

  return (
    <Container className="py-16 md:py-24">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="font-mono text-xs text-ink-muted">
          Services / Capabilities
        </span>
        <h1 className="text-[clamp(2rem,4.6vw,3.3rem)] font-semibold tracking-[-0.04em] leading-[1.1] text-white mt-2 mb-4">
          What I can help you build.
        </h1>
        <p className="text-ink-secondary leading-relaxed whitespace-pre-line text-[0.98rem]">
          {servicesPage.intro}
        </p>

        <div className="flex flex-wrap gap-3 mt-7">
          <a
            href={mailto}
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-sm font-semibold transition-colors"
          >
            Email Me
          </a>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-elevated hover:bg-surface-hover text-ink text-sm font-medium border border-line hover:border-line-strong transition-colors"
          >
            View Projects
          </Link>
        </div>
      </div>

      {/* Services grid */}
      <section className="mt-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, idx) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group ui-card-interactive flex flex-col gap-3 rounded-[20px] p-6"
              aria-label={`View service ${service.title}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-ink-muted">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[11px] text-ink-muted truncate">
                  /{service.slug}
                </span>
              </div>

              <h2 className="font-semibold text-lg text-white tracking-[-0.015em] group-hover:text-accent transition-colors">
                {service.title}
              </h2>

              <p className="text-sm text-ink-secondary leading-relaxed">
                {service.summary}
              </p>

              {service.deliverables && service.deliverables.length > 0 && (
                <div className="mt-2 pt-3 border-t border-line-subtle">
                  <p className="font-mono text-xs text-ink-muted mb-2">
                    Deliverables
                  </p>
                  <ul className="text-sm text-ink-secondary list-disc pl-4 space-y-1">
                    {service.deliverables.slice(0, 3).map((d) => (
                      <li key={d.id ?? d.text}>{d.text}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-auto pt-4 text-sm text-accent font-medium">
                View details
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How projects typically run */}
      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white mb-5">
          How projects typically run
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {servicesPage.howItWorks.map((step, idx) => (
            <div
              key={step.title}
              className="ui-card rounded-[20px] p-6"
            >
              <span className="font-mono text-xs text-ink-muted">
                Step {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="font-semibold text-lg text-white mt-1.5 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-ink-secondary whitespace-pre-line leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* What to prepare */}
      <section className="mt-14">
        <div className="ui-card ui-card-accent rounded-[20px] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white mb-2">
            What to prepare for a consultation
          </h2>
          <p className="text-ink-secondary leading-relaxed mb-4 whitespace-pre-line">
            {servicesPage.prepareIntro}
          </p>

          <ul className="list-disc pl-5 space-y-2 text-ink-secondary text-sm">
            {servicesPage.prepareItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <div className="mt-6">
            <a
              href={mailto}
              className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-sm font-semibold transition-colors"
            >
              Email Me
            </a>
          </div>
        </div>
      </section>
    </Container>
  );
}
