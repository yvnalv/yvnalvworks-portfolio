// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";


import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
// import { CodeSlash } from "react-bootstrap-icons";

const EMAIL = "yvnalvworks@gmail.com";

export default async function CustomSoftwareService() {
  // Strong proof for this service
  const featuredSlugs = ["prodigy", "volto", "sparesync"];
  const featuredProjects = await getFeaturedProjects(featuredSlugs);

  const subject = "Consultation Request - Custom Software & Digital Transformation";
  const body =
    "Hi Yovan,%0D%0A%0D%0AI’d like to discuss a custom software or digital transformation project.%0D%0A%0D%0A" +
    "Current workflow or process:%0D%0A" +
    "Main pain points:%0D%0A" +
    "Users involved (roles):%0D%0A" +
    "Existing systems (if any):%0D%0A" +
    "Goals (efficiency, visibility, automation):%0D%0A%0D%0A" +
    "Thanks!";

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      {/* Hero */}
      <div className="flex items-start gap-4 mb-6">
        {/* <div className="text-[#c1ff72]">
          <CodeSlash className="text-4xl" />
        </div> */}

        <div>
          <h1 className="text-3xl md:text-5xl font-bold mb-2">
            Custom Software &amp; Digital Transformation
          </h1>
          <p className="text-gray-300 leading-relaxed">
            I design and build custom systems that replace manual, fragmented
            workflows with reliable digital tools. The focus is practical
            transformation that improves daily operations, visibility, and
            decision making.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              "Process Digitization",
              "Operational Systems",
              "Dashboards",
              "Real-time Monitoring",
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
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`}
              className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
            >
              Discuss a project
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

      {/* Outcomes */}
      <section className="mb-10 mt-10">
        <h2 className="text-2xl font-semibold mb-3">Outcomes</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Reduced manual work and duplicated processes</li>
          <li>Centralized and reliable operational data</li>
          <li>Real-time visibility into performance and bottlenecks</li>
          <li>Clear workflows for operators, supervisors, and managers</li>
          <li>Systems that scale with business growth</li>
        </ul>
      </section>

      {/* Use cases */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Common use cases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Production and operations monitoring",
              desc: "Track productivity, downtime, and performance in real time.",
            },
            {
              title: "Inventory and asset management",
              desc: "Digitize stock tracking, usage, and planning workflows.",
            },
            {
              title: "Internal dashboards and admin tools",
              desc: "Give teams a shared view of data and system status.",
            },
            {
              title: "Process automation",
              desc: "Automate repetitive tasks, validations, and reporting.",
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
          <li>Understand current workflow and pain points</li>
          <li>Define scope, users, and success metrics</li>
          <li>Design system architecture and data model</li>
          <li>Build incrementally with feedback</li>
          <li>Deploy, validate, and document</li>
          <li>Support adoption and iteration</li>
        </ol>
      </section>

      {/* Deliverables */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">What you get</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Custom-built web or desktop application</li>
          <li>Integrated database and APIs</li>
          <li>Role-based access and workflows</li>
          <li>Deployment and maintenance guidance</li>
          <li>Clear documentation for teams</li>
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
          <h2 className="text-2xl font-semibold mb-2">
            Ready to digitize your workflow?
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Email me your current process and challenges. I will help you design
            a practical system that fits your operations.
          </p>

          <p className="font-semibold mb-2">What to prepare</p>
          <ul className="list-disc list-inside space-y-1 text-gray-400 mb-4">
            <li>Current workflow description</li>
            <li>Main pain points</li>
            <li>Users and roles</li>
            <li>Desired outcomes</li>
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
