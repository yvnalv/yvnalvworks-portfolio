// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

// app/services/deployment-apis/page.tsx

import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
// import { HddNetwork } from "react-bootstrap-icons";

const EMAIL = "yvnalvworks@gmail.com";

export default async function DeploymentApisService() {
  // Curated proof for this service
  const featuredSlugs = ["vialvision", "car-price-prediction", "volto"];
  const featuredProjects = await getFeaturedProjects(featuredSlugs);

  const subject = "Consultation Request - Deployment & APIs";
  const body =
    "Hi Yovan,%0D%0A%0D%0AI’d like to discuss deployment and API integration for a project.%0D%0A%0D%0A" +
    "What are we deploying (model/app/service):%0D%0A" +
    "Target environment (Raspberry Pi/server/cloud):%0D%0A" +
    "Expected traffic/usage:%0D%0A" +
    "Integration needs (web app, dashboard, mobile, internal systems):%0D%0A%0D%0A" +
    "Thanks!";

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        {/* <div className="text-[#c1ff72]">
          <HddNetwork className="text-4xl" />
        </div> */}

        <div>
          <h1 className="text-3xl md:text-5xl font-bold mb-2">Deployment &amp; APIs</h1>
          <p className="text-gray-300 leading-relaxed">
            I turn models and prototypes into usable systems by packaging them behind clean APIs, building lightweight web interfaces,
            and deploying them on devices or servers with stable performance.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {["FastAPI", "REST APIs", "Web UI", "Edge Deployment", "Real-time Systems"].map((tag) => (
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
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`}
              className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
            >
              Discuss a project
            </a>
            <a
              href="#featured-projects"
              className="inline-block border border-[#c1ff72] text-[#c1ff72] hover:bg-[#c1ff72] hover:text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
            >
              See related projects
            </a>
          </div>
        </div>
      </div>

      {/* Section A: Outcomes */}
      <section className="mb-10 mt-10">
        <h2 className="text-2xl font-semibold mb-3">Outcomes</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Stable API endpoints for inference, reporting, and integrations</li>
          <li>Low-latency deployments on edge devices or servers</li>
          <li>Simple web interfaces for non-technical users</li>
          <li>Versioned models and configs so updates are controlled</li>
          <li>Clear documentation and handover for maintainability</li>
        </ul>
      </section>

      {/* Section B: Use cases */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Common use cases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Model served as an API",
              desc: "Expose prediction endpoints with clear schemas, validation, and documentation.",
            },
            {
              title: "Edge inference deployment",
              desc: "Run models locally on Raspberry Pi or similar devices with performance tuning.",
            },
            {
              title: "Web UI for predictions",
              desc: "Provide an upload form, live results, and visual outputs like bounding boxes.",
            },
            {
              title: "Real-time integrations",
              desc: "Connect ingestion and dashboards using websockets or SignalR style updates.",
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
          <li>Clarify target environment and success metrics (latency, throughput, reliability)</li>
          <li>Define API contracts and integration requirements</li>
          <li>Package core logic into a clean service layer</li>
          <li>Implement endpoints, validation, and error handling</li>
          <li>Optimize performance (caching, batching, model warmup)</li>
          <li>Deliver deployment guide and runbook</li>
        </ol>
      </section>

      {/* Section D: Deliverables */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">What you get</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Deployed service (FastAPI or suitable stack) with documented endpoints</li>
          <li>Optional lightweight web UI for usage and demonstration</li>
          <li>Versioned model files and configuration strategy</li>
          <li>Deployment guide (local, edge, or server)</li>
          <li>Basic monitoring/logging setup guidance</li>
        </ul>
      </section>

      {/* Section E: Featured Projects */}
      <section id="featured-projects" className="mb-10 mt-14">
        <h2 className="text-2xl font-semibold mb-6">Featured Projects</h2>

        {featuredProjects.length === 0 ? (
          <p className="text-gray-400">No featured projects yet.</p>
        ) : (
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

      {/* Section F: CTA */}
      <section className="mt-14">
        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Ready to talk?</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Email me what you want to deploy and where it should run. I will suggest a clean architecture and a practical deployment plan.
          </p>

          <p className="font-semibold mb-2">What to prepare</p>
          <ul className="list-disc list-inside space-y-1 text-gray-400 mb-4">
            <li>What you are deploying (model, app, pipeline)</li>
            <li>Target environment (Pi, server, cloud)</li>
            <li>Expected usage volume and latency needs</li>
            <li>Integration needs (web app, dashboard, internal systems)</li>
          </ul>

          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`}
            className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
          >
            Email me
          </a>
        </div>
      </section>
    </div>
  );
}
