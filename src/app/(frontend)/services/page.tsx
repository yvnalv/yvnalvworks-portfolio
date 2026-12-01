export const dynamic = "force-dynamic";

import type { JSX } from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import {
  GraphUp,
  Database,
  Eye,
  CodeSlash,
  PersonLinesFill,
  Diagram3,
  Cpu,
  HddNetwork,
  LightningCharge,
  ArrowRight,
} from "react-bootstrap-icons";

import { getPublished } from "@/lib/content";
import { getSiteSettings, buildMailto } from "@/lib/settings";
import type { Service } from "@/payload-types";

const iconMap: Record<string, JSX.Element> = {
  GraphUp: <GraphUp className="text-[#c1ff72] text-3xl" />,
  Database: <Database className="text-[#c1ff72] text-3xl" />,
  Eye: <Eye className="text-[#c1ff72] text-3xl" />,
  CodeSlash: <CodeSlash className="text-[#c1ff72] text-3xl" />,
  PersonLinesFill: <PersonLinesFill className="text-[#c1ff72] text-3xl" />,
  Diagram3: <Diagram3 className="text-[#c1ff72] text-3xl" />,
  Cpu: <Cpu className="text-[#c1ff72] text-3xl" />,
  HddNetwork: <HddNetwork className="text-[#c1ff72] text-3xl" />,
  LightningCharge: <LightningCharge className="text-[#c1ff72] text-3xl" />,
};

export default async function ServicesIndexPage() {
  const services = await getPublished<Service>("services", { sort: "order" });
  const { contactEmail, servicesPage } = await getSiteSettings();

  const mailto = buildMailto(contactEmail, servicesPage.mailtoSubject, servicesPage.mailtoBody);

  return (
    <Container className="py-30 md:py-40">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
          Services
        </span>
        <h1 className="text-3xl md:text-5xl font-bold mt-2 mb-4">
          What I Can Help You Build
        </h1>
        <p className="text-gray-300 leading-relaxed whitespace-pre-line">
          {servicesPage.intro}
        </p>

        <div className="flex flex-wrap gap-4 mt-6">
          <a
            href={mailto}
            className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
          >
            Email me
          </a>
          <Link
            href="/projects"
            className="inline-block border border-[#c1ff72] text-[#c1ff72] hover:bg-[#c1ff72] hover:text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
          >
            View Projects
          </Link>
        </div>
      </div>

      {/* Services grid */}
      <section className="mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group vercel-card-interactive flex flex-col gap-3 rounded-2xl p-6"
              aria-label={`View service ${service.title}`}
            >
              <div className="flex items-center gap-3.5">
                {service.icon && iconMap[service.icon] ? (
                  <div className="w-11 h-11 shrink-0 rounded-xl border border-white/[0.1] bg-surface-subtle vercel-art-grid grid place-items-center [&>svg]:text-xl">
                    {iconMap[service.icon]}
                  </div>
                ) : null}
                <h2 className="font-semibold text-base text-white tracking-[-0.015em] group-hover:text-[#c1ff72] transition-colors">
                  {service.title}
                </h2>
              </div>

              <p className="text-sm text-foreground-secondary leading-relaxed">
                {service.summary}
              </p>

              {service.deliverables && service.deliverables.length > 0 && (
                <div className="mt-2 pt-3 border-t border-white/[0.07]">
                  <p className="text-xs uppercase tracking-widest text-foreground-muted mb-2">
                    What you get
                  </p>
                  <ul className="text-sm text-foreground-secondary list-disc list-inside space-y-1">
                    {service.deliverables.slice(0, 3).map((d) => (
                      <li key={d.id ?? d.text}>{d.text}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-auto pt-4 flex items-center gap-2 text-sm text-[#c1ff72] font-medium">
                <span>View details</span>
                <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works (site-level copy) */}
      <section className="mt-14">
        <h2 className="text-2xl font-semibold mb-4">How projects typically run</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {servicesPage.howItWorks.map((step) => (
            <div
              key={step.title}
              className="vercel-card rounded-2xl p-6"
            >
              <h3 className="font-semibold text-base text-white mb-2">{step.title}</h3>
              <p className="text-sm text-foreground-secondary whitespace-pre-line leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What to prepare (site-level copy) */}
      <section className="mt-14">
        <div className="vercel-card rounded-2xl p-6 sm:p-7">
          <h2 className="text-2xl font-semibold mb-2">What to prepare for a consultation</h2>
          <p className="text-gray-300 leading-relaxed mb-4 whitespace-pre-line">
            {servicesPage.prepareIntro}
          </p>

          <ul className="list-disc list-inside space-y-2 text-gray-400">
            {servicesPage.prepareItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <div className="mt-6">
            <a
              href={mailto}
              className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
            >
              Email me
            </a>
          </div>
        </div>
      </section>
    </Container>
  );
}
