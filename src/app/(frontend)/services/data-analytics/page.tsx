// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";


import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
// import { GraphUp } from "react-bootstrap-icons";

const EMAIL = "yvnalvworks@gmail.com";

export default async function DataAnalyticsService() {
  // Strong proof for this service
  const featuredSlugs = ["price-tracker", "genome-visualization", "volto"];
  const featuredProjects = await getFeaturedProjects(featuredSlugs);

  const subject = "Consultation Request - Data & Analytics";
  const body =
    "Hi Yovan,%0D%0A%0D%0AI’d like to discuss a data and analytics project.%0D%0A%0D%0A" +
    "Business problem or question:%0D%0A" +
    "Data sources (CSV, DB, API, sensors):%0D%0A" +
    "Expected output (dashboard, report, insights):%0D%0A" +
    "Decision or action this should support:%0D%0A%0D%0A" +
    "Thanks!";

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        {/* <div className="text-[#c1ff72]">
          <GraphUp className="text-4xl" />
        </div> */}

        <div>
          <h1 className="text-3xl md:text-5xl font-bold mb-2">
            Data &amp; Analytics
          </h1>
          <p className="text-gray-300 leading-relaxed">
            I help turn raw, scattered data into clear insights that support
            decisions. The focus is on practical analysis, clean visuals, and
            outputs that people can actually use.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              "Data Collection",
              "Data Cleaning",
              "Exploratory Analysis",
              "Dashboards",
              "Insight Reporting",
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
          <li>Clear answers to business and operational questions</li>
          <li>Reliable metrics and KPIs aligned to decisions</li>
          <li>Dashboards that improve visibility and response time</li>
          <li>Structured, reusable datasets</li>
          <li>Analysis that is easy to explain and defend</li>
        </ul>
      </section>

      {/* Use cases */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Common use cases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Operational performance analysis",
              desc: "Understand productivity, trends, and bottlenecks using real data.",
            },
            {
              title: "Research and technical visualization",
              desc: "Create clean, publication-ready visuals from complex datasets.",
            },
            {
              title: "Business and market analysis",
              desc: "Analyze pricing, behavior, or usage patterns to support decisions.",
            },
            {
              title: "Monitoring and reporting",
              desc: "Build dashboards for ongoing tracking and communication.",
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
          <li>Clarify the question and decision context</li>
          <li>Review data availability and quality</li>
          <li>Clean, structure, and validate the data</li>
          <li>Perform analysis and visualization</li>
          <li>Translate findings into insights and actions</li>
          <li>Deliver reusable outputs and documentation</li>
        </ol>
      </section>

      {/* Deliverables */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">What you get</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Analysis report or insight summary</li>
          <li>Dashboards or visual outputs</li>
          <li>Clean datasets and calculation logic</li>
          <li>Reproducible notebooks or scripts</li>
          <li>Documentation for future use</li>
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
          <h2 className="text-2xl font-semibold mb-2">Ready to get insights?</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Email me your data and the question you want to answer. I will help
            you decide the right analysis approach and outputs.
          </p>

          <p className="font-semibold mb-2">What to prepare</p>
          <ul className="list-disc list-inside space-y-1 text-gray-400 mb-4">
            <li>Business or research question</li>
            <li>Available data sources</li>
            <li>Who will use the results</li>
            <li>Preferred output format</li>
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
