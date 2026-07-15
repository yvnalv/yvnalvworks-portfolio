// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";


import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
// import { Eye } from "react-bootstrap-icons";

const EMAIL = "yvnalvworks@gmail.com"; // <-- change if needed

export default async function ComputerVisionService() {
  // Featured project slugs for this service
  const featuredSlugs = ["vialvision"];
  const featuredProjects = await getFeaturedProjects(featuredSlugs);

  const subject = "Consultation Request - Computer Vision";
  const body =
    "Hi Yovan,%0D%0A%0D%0AI’d like to discuss a computer vision project.%0D%0A%0D%0A" +
    "Use case:%0D%0A" +
    "Dataset availability (images/video):%0D%0A" +
    "Expected classes/labels:%0D%0A" +
    "Deployment target (Raspberry Pi / Jetson / Server):%0D%0A" +
    "Latency target:%0D%0A%0D%0A" +
    "Thanks!";

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        {/* <div className="text-[#c1ff72]">
          <Eye className="text-4xl" />
        </div> */}
        <div>
          <h1 className="text-3xl md:text-5xl font-bold mb-2">Computer Vision</h1>
          <p className="text-gray-300 leading-relaxed">
            I build computer vision systems for detection, classification, and measurement optimized for real-world constraints like edge
            devices, production environments, and low-latency requirements.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {["Detection", "Classification", "Edge AI", "Deployment", "Automation"].map((tag) => (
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

      {/* Section A Outcomes */}
      <section className="mb-10 mt-10">
        <h2 className="text-2xl font-semibold mb-3">Outcomes</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Automated inspection and quality control to reduce manual checking</li>
          <li>Faster and more consistent detection for operational reliability</li>
          <li>Edge deployment (Raspberry Pi / Jetson) or server-based inference</li>
          <li>API + UI delivery (not only a model in a notebook)</li>
          <li>Reproducible pipeline with documentation and clean handover</li>
        </ul>
      </section>

      {/* Section B Use Cases */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Common use cases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Defect detection & visual QC",
              desc: "Automate inspection to detect defects and reduce operator subjectivity.",
            },
            {
              title: "Counting & measurement",
              desc: "Measure fill-level, presence/absence, and simple geometric metrics from images.",
            },
            {
              title: "Edge AI deployment",
              desc: "Run inference on-device with low latency and offline capability.",
            },
            {
              title: "API-ready CV systems",
              desc: "Expose inference through REST APIs and deliver web interfaces for users.",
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

      {/* Section C Process */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">How I work</h2>
        <ol className="list-decimal list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Scoping + success metrics (what “good” looks like)</li>
          <li>Data review + feasibility (quality, edge cases, constraints)</li>
          <li>Prototype (PoC) to validate model + pipeline</li>
          <li>Iteration + evaluation (precision/recall, latency, failure modes)</li>
          <li>Deployment (API/UI/Edge) and environment hardening</li>
          <li>Handover + documentation (reproducibility, maintainability)</li>
        </ol>
      </section>

      {/* Section D Deliverables */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">What you get</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Working web demo (upload → prediction → visualized results)</li>
          <li>REST API + docs (OpenAPI-ready)</li>
          <li>Model weights + versioned configuration</li>
          <li>Deployment guide (Raspberry Pi / server)</li>
          <li>Optional training and knowledge transfer</li>
        </ul>
      </section>

      {/* Section E Featured Projects */}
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

      {/* Section F Final CTA */}
      <section className="mt-14">
        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Ready to talk?</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Email me with a short summary of your use case. The more context you provide, the faster I can advise the best approach.
          </p>

          <div className="text-gray-300 leading-relaxed mb-4">
            <p className="font-semibold mb-2">What to prepare</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Sample images/video (if available)</li>
              <li>Expected classes/labels</li>
              <li>Latency target</li>
              <li>Deployment environment (Pi/Jetson/Server)</li>
            </ul>
          </div>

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
