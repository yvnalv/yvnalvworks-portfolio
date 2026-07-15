// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";


import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
// import { Database } from "react-bootstrap-icons";

const EMAIL = "yvnalvworks@gmail.com";

export default async function AiSystemsService() {
  // Strong proof for this service
  const featuredSlugs = ["car-price-prediction", "vialvision", "volto"];
  const featuredProjects = await getFeaturedProjects(featuredSlugs);

  const subject = "Consultation Request - AI Systems & Deployment";
  const body =
    "Hi Yovan,%0D%0A%0D%0AI’d like to discuss an AI system or model deployment.%0D%0A%0D%0A" +
    "Problem to solve:%0D%0A" +
    "Type of prediction or automation:%0D%0A" +
    "Data availability:%0D%0A" +
    "Target environment (API, edge, server):%0D%0A" +
    "Expected users or integrations:%0D%0A%0D%0A" +
    "Thanks!";

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        {/* <div className="text-[#c1ff72]">
          <Database className="text-4xl" />
        </div> */}

        <div>
          <h1 className="text-3xl md:text-5xl font-bold mb-2">
            AI Systems &amp; Model Deployment
          </h1>
          <p className="text-gray-300 leading-relaxed">
            I build machine learning systems that go beyond experiments.
            Models are packaged into reliable services, deployed in real
            environments, and integrated with applications that people actually use.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              "Machine Learning",
              "Prediction Systems",
              "Model Serving",
              "APIs",
              "Production Deployment",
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

      {/* Outcomes */}
      <section className="mb-10 mt-10">
        <h2 className="text-2xl font-semibold mb-3">Outcomes</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Models that can be used via API or application</li>
          <li>Consistent and reproducible predictions</li>
          <li>Clear interfaces for integration</li>
          <li>Performance that meets real usage needs</li>
          <li>Systems that can be monitored and maintained</li>
        </ul>
      </section>

      {/* Use cases */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Common use cases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Prediction APIs",
              desc: "Serve models for pricing, forecasting, classification, or scoring.",
            },
            {
              title: "Automation and decision support",
              desc: "Embed predictions into workflows to reduce manual decisions.",
            },
            {
              title: "Edge or on-device inference",
              desc: "Run models locally when latency or connectivity matters.",
            },
            {
              title: "Internal ML services",
              desc: "Centralized models used across dashboards or applications.",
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

      {/* Process */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">How I work</h2>
        <ol className="list-decimal list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Clarify the problem and success criteria</li>
          <li>Review data and modeling feasibility</li>
          <li>Train and evaluate models</li>
          <li>Package models into services or APIs</li>
          <li>Deploy and validate in real usage</li>
          <li>Document and hand over</li>
        </ol>
      </section>

      {/* Deliverables */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">What you get</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Deployed AI service or API</li>
          <li>Model files and versioning strategy</li>
          <li>Clear request and response schemas</li>
          <li>Deployment and usage documentation</li>
          <li>Optional demo UI</li>
        </ul>
      </section>

      {/* Featured projects */}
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
                  <p className="text-sm text-gray-400">
                    {project.description}
                  </p>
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

      {/* CTA */}
      <section className="mt-14">
        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Ready to deploy AI?</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Email me what you want to automate or predict. I will help you design
            a practical AI system that fits your environment.
          </p>

          <p className="font-semibold mb-2">What to prepare</p>
          <ul className="list-disc list-inside space-y-1 text-gray-400 mb-4">
            <li>Problem and expected output</li>
            <li>Available data</li>
            <li>Target environment</li>
            <li>Integration needs</li>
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
