// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

// app/services/data-preprocessing/page.tsx

import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
// import { Cpu } from "react-bootstrap-icons";

const EMAIL = "yvnalvworks@gmail.com";

export default async function DataPreprocessingService() {
  // curated proof for this service
  const featuredSlugs = ["price-tracker", "car-price-prediction"];
  const featuredProjects = await getFeaturedProjects(featuredSlugs);

  const subject = "Consultation Request - Data Preprocessing";
  const body =
    "Hi Yovan,%0D%0A%0D%0AI’d like to discuss a data preprocessing / data cleaning project.%0D%0A%0D%0A" +
    "Data type (tabular/text/time-series):%0D%0A" +
    "Current issues (missing values, duplicates, outliers, inconsistent schema):%0D%0A" +
    "Target usage (analysis/ML/dashboard):%0D%0A" +
    "Data size + format (CSV/DB/etc):%0D%0A%0D%0A" +
    "Thanks!";

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        {/* <div className="text-[#c1ff72]">
          <Cpu className="text-4xl" />
        </div> */}

        <div>
          <h1 className="text-3xl md:text-5xl font-bold mb-2">Data Preprocessing</h1>
          <p className="text-gray-300 leading-relaxed">
            I clean, normalize, and transform raw data into analysis- and model-ready datasets, so your dashboards, metrics, and machine learning
            results are built on reliable foundations.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {["Cleaning", "Normalization", "Feature Engineering", "Data Quality", "Pipelines"].map((tag) => (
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

      {/* Section A   Outcomes */}
      <section className="mb-10 mt-10">
        <h2 className="text-2xl font-semibold mb-3">Outcomes</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Higher data quality: fewer missing values, duplicates, and inconsistencies</li>
          <li>More reliable KPIs and dashboards (less “garbage in, garbage out”)</li>
          <li>Feature-ready datasets for modeling and forecasting</li>
          <li>Reproducible transformations (not manual Excel steps)</li>
          <li>Clear documentation of assumptions and preprocessing rules</li>
        </ul>
      </section>

      {/* Section B   Common use cases */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Common use cases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Messy scraped or semi-structured data",
              desc: "Normalize inconsistent fields, fix parsing issues, and enforce schema consistency.",
            },
            {
              title: "Machine learning dataset preparation",
              desc: "Handle missing values, encoding, scaling, and train/test splitting safely.",
            },
            {
              title: "Time-series cleanup",
              desc: "Resample, handle gaps, align timestamps, and create reliable aggregates.",
            },
            {
              title: "Feature engineering pipelines",
              desc: "Create meaningful features and ensure they’re reproducible across environments.",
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

      {/* Section C   How I work */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">How I work</h2>
        <ol className="list-decimal list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Understand goals + downstream usage (analysis vs ML vs dashboard)</li>
          <li>Data audit (schema, missingness, duplicates, outliers, leakage)</li>
          <li>Define cleaning rules and transformations with clear assumptions</li>
          <li>Implement reproducible pipelines (scripts/notebooks/jobs)</li>
          <li>Validation checks (row counts, ranges, constraints, drift checks)</li>
          <li>Documentation + handover (so it’s maintainable)</li>
        </ol>
      </section>

      {/* Section D   What you get */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">What you get</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Clean dataset in your desired format (CSV/Parquet/DB tables)</li>
          <li>Reusable preprocessing pipeline (Python + config)</li>
          <li>Data quality checks and validation rules</li>
          <li>Documentation of transformations and assumptions</li>
          <li>Optional: feature set ready for modeling</li>
        </ul>
      </section>

      {/* Section E   Featured Projects */}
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
          <Link href="/projects" className="inline-block text-sm text-[#c1ff72] hover:text-white font-medium">
            Browse all projects →
          </Link>
        </div>
      </section>

      {/* Section F   CTA */}
      <section className="mt-14">
        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Ready to talk?</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Email me your dataset context and what you’re trying to achieve. I’ll propose a cleaning and preprocessing plan that’s measurable and reproducible.
          </p>

          <p className="font-semibold mb-2">What to prepare</p>
          <ul className="list-disc list-inside space-y-1 text-gray-400 mb-4">
            <li>Data sample or schema</li>
            <li>Known issues (missing values, duplicates, outliers)</li>
            <li>Downstream usage (analysis, ML, dashboards)</li>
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
