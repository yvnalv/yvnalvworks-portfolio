// app/services/page.tsx
"use client";

import Link from "next/link";
import Container from "@/components/layout/Container";
import {
  GraphUp,
  Database,
  Eye,
  CodeSlash,
  PersonLinesFill,
  ArrowRight,
} from "react-bootstrap-icons";

const EMAIL = "yvnalvworks@gmail.com";

type Service = {
  title: string;
  slug: string;
  description: string;
  icon: JSX.Element;
  highlights: string[];
  bestFor: string[];
};

import type { JSX } from "react";

const services: Service[] = [
  {
    title: "Data & Analytics",
    slug: "data-analytics",
    description:
      "Turn raw data into clean datasets, dashboards, and decision-ready insights.",
    icon: <GraphUp className="text-[#c1ff72] text-3xl" />,
    highlights: [
      "Data cleaning and structuring",
      "Exploratory analysis and KPI definition",
      "Dashboards and reporting",
      "Reusable notebooks or scripts",
    ],
    bestFor: [
      "Operations reporting",
      "Market and pricing analysis",
      "Research visualization",
      "Monitoring metrics",
    ],
  },
  {
    title: "AI Systems & Model Deployment",
    slug: "ai-systems",
    description:
      "Build machine learning systems that run in production via APIs, apps, or edge devices.",
    icon: <Database className="text-[#c1ff72] text-3xl" />,
    highlights: [
      "Model training and evaluation",
      "Model serving via API",
      "Deployment and integration",
      "Documentation and handover",
    ],
    bestFor: [
      "Prediction services",
      "Automation and decision support",
      "Forecasting and scoring",
      "Internal ML tools",
    ],
  },
  {
    title: "Computer Vision",
    slug: "computer-vision",
    description:
      "Detection, classification, and measurement from images or video for real-world use cases.",
    icon: <Eye className="text-[#c1ff72] text-3xl" />,
    highlights: [
      "Object detection and classification",
      "Measurement and counting",
      "Edge inference on Raspberry Pi",
      "Demo UI and API integration",
    ],
    bestFor: [
      "Visual inspection and QC",
      "Lab automation",
      "Counting and measurement",
      "On-device inference needs",
    ],
  },
  {
    title: "Custom Software & Digital Transformation",
    slug: "custom-software",
    description:
      "Digitize workflows with dashboards and operational systems that improve visibility and efficiency.",
    icon: <CodeSlash className="text-[#c1ff72] text-3xl" />,
    highlights: [
      "Internal tools and admin panels",
      "Real-time monitoring dashboards",
      "Role-based workflows",
      "Database and API integrations",
    ],
    bestFor: [
      "Manufacturing operations",
      "Inventory and traceability systems",
      "Process automation",
      "Team dashboards",
    ],
  },
  {
    title: "Consulting & Training",
    slug: "consulting-training",
    description:
      "Practical consulting, architecture reviews, and hands-on training for teams and individuals.",
    icon: <PersonLinesFill className="text-[#c1ff72] text-3xl" />,
    highlights: [
      "System or model review",
      "Technical direction and roadmap",
      "Workshops and mentoring",
      "Reusable learning materials",
    ],
    bestFor: [
      "Teams building data products",
      "Project scoping and feasibility",
      "Skill up for ML and deployment",
      "Architecture cleanup",
    ],
  },
];

export default function ServicesIndexPage() {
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

        {/* CTA */}
        <div className="flex flex-wrap gap-4 mt-6">
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`}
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
                <div>{service.icon}</div>
                <h2 className="font-semibold text-lg">{service.title}</h2>
              </div>

              <p className="text-sm text-gray-400">{service.description}</p>

              <div className="mt-2">
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">
                  What you get
                </p>
                <ul className="text-sm text-gray-300 list-disc list-inside space-y-1">
                  {service.highlights.slice(0, 3).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-4 flex items-center gap-2 text-[#c1ff72] font-medium">
                <span>View details</span>
                <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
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

      {/* What to prepare */}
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
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`}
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
