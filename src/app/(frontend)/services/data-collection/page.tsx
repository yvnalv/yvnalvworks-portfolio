// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";


import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
// import { GraphUp } from "react-bootstrap-icons";

const EMAIL = "yvnalvworks@gmail.com";

export default async function DataCollectionService() {
  const featuredSlugs = ["price-tracker", "trashr", "volto"];
  const featuredProjects = await getFeaturedProjects(featuredSlugs);

  const subject = "Consultation Request - Data Collection";
  const body =
    "Hi Yovan,%0D%0A%0D%0AI’d like to discuss a data collection project.%0D%0A%0D%0A" +
    "Data sources (API/website/sensors):%0D%0A" +
    "Frequency (real-time/daily/weekly):%0D%0A" +
    "Volume/scale:%0D%0A" +
    "Output format needed (DB/CSV/dashboard):%0D%0A%0D%0A" +
    "Thanks!";

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        {/* <div className="text-[#c1ff72]">
          <GraphUp className="text-4xl" />
        </div> */}
        <div>
          <h1 className="text-3xl md:text-5xl font-bold mb-2">Data Collection</h1>
          <p className="text-gray-300 leading-relaxed">
            I build reliable data collection pipelines from APIs, websites, sensors, and operational systems, so you can turn raw signals into
            clean, structured datasets ready for analysis, dashboards, or machine learning.
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            {["APIs", "Web Scraping", "IoT/Sensors", "ETL", "Automation"].map((tag) => (
              <span key={tag} className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-3 py-1 rounded-sm">
                {tag}
              </span>
            ))}
          </div>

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
          <li>Automated data extraction and ingestion with reliable scheduling</li>
          <li>Clean, structured datasets ready for analysis and reporting</li>
          <li>Reduced manual data work and faster decision-making</li>
          <li>Monitoring and alerts for pipeline reliability</li>
          <li>Documentation and reproducible workflows</li>
        </ul>
      </section>

      {/* Use cases */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Common use cases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: "Competitive price tracking", desc: "Collect product prices and changes over time for insights and alerts." },
            { title: "Sensor / IoT ingestion", desc: "Stream device data into a database for monitoring and analysis." },
            { title: "API integrations", desc: "Connect internal/external APIs and unify data into one schema." },
            { title: "Operational reporting datasets", desc: "Build datasets that power dashboards and machine learning." },
          ].map((x) => (
            <div key={x.title} className="bg-[#232325] rounded-sm px-6 py-5 shadow border border-zinc-800">
              <h3 className="font-semibold text-lg mb-2">{x.title}</h3>
              <p className="text-sm text-gray-400">{x.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">How I work</h2>
        <ol className="list-decimal list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Scope sources, access, and data model (what you need + why)</li>
          <li>Prototype extraction and validate data quality</li>
          <li>Build ingestion pipeline (ETL/ELT) and storage schema</li>
          <li>Add validation, retries, logging, and monitoring</li>
          <li>Deliver exports or integrations to downstream systems</li>
          <li>Document and handover with clear runbooks</li>
        </ol>
      </section>

      {/* Deliverables */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">What you get</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Automated pipeline (scripts/services) with scheduling</li>
          <li>Clean dataset schema + export options (DB/CSV/Parquet)</li>
          <li>Monitoring logs + failure alerts (optional)</li>
          <li>Documentation + handover</li>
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
                  <Image src={project.image} alt={project.title} fill className="object-cover group-hover:opacity-95 transition" />
                </div>
                <div className="p-5 flex flex-col gap-2 flex-grow">
                  <h3 className="text-white font-semibold text-lg group-hover:text-[#c1ff72] transition">{project.title}</h3>
                  <p className="text-sm text-gray-400">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-2 py-1 rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-3">
                    <span className="inline-block text-sm text-[#c1ff72] hover:text-white font-medium">View Project →</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6">
          <Link href="/projects" className="inline-block text-sm text-[#c1ff72] hover:text-white font-medium">
            Browse all projects →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-14">
        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Ready to talk?</h2>
          <p className="text-gray-300 leading-relaxed mb-4">Email me with your data source and desired output. I’ll suggest the best approach.</p>

          <p className="font-semibold mb-2">What to prepare</p>
          <ul className="list-disc list-inside space-y-1 text-gray-400 mb-4">
            <li>Data sources and access method (API/website/sensors)</li>
            <li>Update frequency (real-time/daily)</li>
            <li>Expected volume and retention period</li>
            <li>Desired output format (DB/export/dashboard)</li>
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
