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
import { getSiteSettings } from "@/lib/settings";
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
  const { contactEmail } = await getSiteSettings();

  const subject = "Consultation Request - Services";
  const body =
    "Hi Yovan,%0D%0A%0D%0AI’d like to discuss a project.%0D%0A%0D%0A" +
    "Service I’m interested in:%0D%0A" +
    "Problem to solve:%0D%0A" +
    "Timeline:%0D%0A" +
    "Any links or sample data:%0D%0A%0D%0A" +
    "Thanks!";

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
        <p className="text-gray-300 leading-relaxed">
          I help teams turn ideas into working systems, from data and AI to
          production-ready software. Pick a service below to see the full
          process, deliverables, and real projects.
        </p>

        <div className="flex flex-wrap gap-4 mt-6">
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${body}`}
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
              className="group flex flex-col gap-3 bg-[#232325] rounded-sm px-6 py-6 shadow transition duration-200 hover:shadow-[#c1ff72] hover:scale-[1.02]"
              aria-label={`View service ${service.title}`}
            >
              <div className="flex items-center gap-4">
                {service.icon ? iconMap[service.icon] : null}
                <h2 className="font-semibold text-lg">{service.title}</h2>
              </div>

              <p className="text-sm text-gray-400">{service.summary}</p>

              {service.deliverables && service.deliverables.length > 0 && (
                <div className="mt-2">
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">
                    What you get
                  </p>
                  <ul className="text-sm text-gray-300 list-disc list-inside space-y-1">
                    {service.deliverables.slice(0, 3).map((d) => (
                      <li key={d.id ?? d.text}>{d.text}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-auto pt-4 flex items-center gap-2 text-[#c1ff72] font-medium">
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
          {[
            {
              title: "1) Scope and success criteria",
              desc: "Clarify the goal, users, constraints, and what success looks like.",
            },
            {
              title: "2) Feasibility and plan",
              desc: "Review available data or systems, identify risks, and propose a practical approach.",
            },
            {
              title: "3) Build and iterate",
              desc: "Deliver an MVP quickly, then improve based on feedback and real usage.",
            },
            {
              title: "4) Deploy and hand over",
              desc: "Deployment guide, documentation, and a clean handover so it is maintainable.",
            },
          ].map((step) => (
            <div
              key={step.title}
              className="bg-[#232325] rounded-sm px-6 py-5 shadow border border-zinc-800"
            >
              <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-gray-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What to prepare (site-level copy) */}
      <section className="mt-14">
        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">What to prepare for a consultation</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            If you want faster progress, send these in your first email. Even a rough outline is fine.
          </p>

          <ul className="list-disc list-inside space-y-2 text-gray-400">
            <li>Problem statement and who the users are</li>
            <li>Any sample data, screenshots, or current workflow</li>
            <li>Constraints (timeline, device, environment, privacy)</li>
            <li>Expected output (dashboard, API, automation, report)</li>
            <li>Definition of success (accuracy, latency, cost, adoption)</li>
          </ul>

          <div className="mt-6">
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${body}`}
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
