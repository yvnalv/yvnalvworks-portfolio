// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

// app/services/digital-transformation/page.tsx

import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
// import { LightningCharge } from "react-bootstrap-icons";

const EMAIL = "yvnalvworks@gmail.com";

export default async function DigitalTransformationService() {
  // Strong proof for this service
  const featuredSlugs = ["prodigy", "volto", "sparesync"];
  const featuredProjects = await getFeaturedProjects(featuredSlugs);

  const subject = "Consultation Request - Digital Transformation";
  const body =
    "Hi Yovan,%0D%0A%0D%0AI’d like to discuss a digital transformation initiative.%0D%0A%0D%0A" +
    "Current process or pain points:%0D%0A" +
    "Industry / business context:%0D%0A" +
    "Teams involved:%0D%0A" +
    "Existing systems (if any):%0D%0A" +
    "Goals (efficiency, visibility, automation):%0D%0A%0D%0A" +
    "Thanks!";

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        {/* <div className="text-[#c1ff72]">
          <LightningCharge className="text-4xl" />
        </div> */}

        <div>
          <h1 className="text-3xl md:text-5xl font-bold mb-2">
            Digital Transformation
          </h1>
          <p className="text-gray-300 leading-relaxed">
            I help organizations modernize manual or fragmented processes into
            integrated digital systems. The focus is practical transformation
            that improves visibility, efficiency, and decision making.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              "Process Digitization",
              "Operational Systems",
              "Real-time Dashboards",
              "Data-driven Decisions",
              "Automation",
            ].map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-3 py-1 rounded-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-4 mt-6">
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(
                subject
              )}&body=${body}`}
              className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
            >
              Discuss a transformation
            </a>
            <a
              href="#featured-projects"
              className="inline-block border border-[#c1ff72] text-[#c1ff72] hover:bg-[#c1ff72] hover:text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
            >
              See real projects
            </a>
          </div>
        </div>
      </div>

      {/* Section A: Outcomes */}
      <section className="mb-10 mt-10">
        <h2 className="text-2xl font-semibold mb-3">Outcomes</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Reduced manual work and duplicated processes</li>
          <li>Centralized and reliable operational data</li>
          <li>Real-time visibility into performance and bottlenecks</li>
          <li>Faster decision making backed by data</li>
          <li>Systems that scale with business growth</li>
        </ul>
      </section>

      {/* Section B: Common use cases */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Common use cases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Production and operations digitization",
              desc: "Replace manual tracking with real-time systems for productivity and traceability.",
            },
            {
              title: "Inventory and asset management",
              desc: "Digitize stock, usage, and movement to improve accuracy and planning.",
            },
            {
              title: "Energy and resource monitoring",
              desc: "Track usage, cost, and anomalies to optimize operations.",
            },
            {
              title: "Cross-team dashboards",
              desc: "Give managers and operators a shared, real-time view of performance.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-[#232325] rounded-sm px-6 py-5 shadow border border-zinc-800"
            >
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section C: Process */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">How I work</h2>
        <ol className="list-decimal list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Understand current workflows and pain points</li>
          <li>Identify high-impact areas for digitization</li>
          <li>Design system architecture and data flows</li>
          <li>Build and deploy incrementally</li>
          <li>Validate with real users and iterate</li>
          <li>Document and support adoption</li>
        </ol>
      </section>

      {/* Section D: Deliverables */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">What you get</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Custom-built operational system or dashboard</li>
          <li>Integrated database and APIs</li>
          <li>Role-based access and workflows</li>
          <li>Deployment and maintenance guidance</li>
          <li>Clear documentation for teams</li>
        </ul>
      </section>

      {/* Section E: Featured Projects */}
      <section id="featured-projects" className="mb-10 mt-14">
        <h2 className="text-2xl font-semibold mb-6">Featured Projects</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}`}>
              <div className="group bg-[#232325] rounded-sm overflow-hidden shadow hover:shadow-[#c1ff72] hover:scale-[1.02] transition duration-200 flex flex-col">
                <div className="relative w-full h-44">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:opacity-95 transition"
                  />
                </div>
                <div className="p-5 flex flex-col gap-2 flex-grow">
                  <h3 className="text-white font-semibold text-lg group-hover:text-[#c1ff72] transition">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-400">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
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
      </section>

      {/* Section F: CTA */}
      <section className="mt-14">
        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Ready to modernize?</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Email me your current workflow and challenges. I will help you
            identify a practical, step-by-step transformation plan.
          </p>

          <p className="font-semibold mb-2">What to prepare</p>
          <ul className="list-disc list-inside space-y-1 text-gray-400 mb-4">
            <li>Current process or system description</li>
            <li>Main pain points and inefficiencies</li>
            <li>Teams involved</li>
            <li>Target outcomes</li>
          </ul>

          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(
              subject
            )}&body=${body}`}
            className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
          >
            Email me
          </a>
        </div>
      </section>
    </div>
  );
}
