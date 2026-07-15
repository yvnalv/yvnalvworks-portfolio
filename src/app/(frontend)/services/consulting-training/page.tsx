// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

// app/services/consulting-training/page.tsx

import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
// import { GraphUp } from "react-bootstrap-icons";

const EMAIL = "yvnalvworks@gmail.com";

export default async function ConsultingTrainingService() {
  // Proof for this service (use as supporting context)
  const featuredSlugs = ["genome-visualization", "vialvision", "volto"];
  const featuredProjects = await getFeaturedProjects(featuredSlugs);

  const subject = "Consultation Request - Consulting & Training";
  const body =
    "Hi Yovan,%0D%0A%0D%0AI’d like to discuss consulting or training support.%0D%0A%0D%0A" +
    "Team background (engineering/data/non-technical):%0D%0A" +
    "Topics of interest:%0D%0A" +
    "Current challenges:%0D%0A" +
    "Preferred format (workshop/mentoring/review):%0D%0A%0D%0A" +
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
            Consulting &amp; Training
          </h1>
          <p className="text-gray-300 leading-relaxed">
            I help teams make better technical decisions through focused consulting
            and hands-on training. The goal is clarity, practical direction, and
            skills your team can use immediately.
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              "Technical Consulting",
              "Architecture Review",
              "ML & Data Workshops",
              "Hands-on Training",
              "Mentoring",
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
              Discuss a session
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
          <li>Clear technical direction and prioritized next steps</li>
          <li>Reduced trial-and-error in data and ML projects</li>
          <li>Teams that understand why decisions are made</li>
          <li>Improved confidence in architecture and tooling choices</li>
          <li>Transfer of practical skills, not just theory</li>
        </ul>
      </section>

      {/* Section B: Common use cases */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Common use cases</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Project and architecture review",
              desc: "Evaluate existing systems, pipelines, or models and identify improvements.",
            },
            {
              title: "Data and ML strategy consulting",
              desc: "Help define realistic use cases, scope, and success metrics.",
            },
            {
              title: "Hands-on team workshops",
              desc: "Practical sessions covering data analysis, ML, or deployment workflows.",
            },
            {
              title: "Mentoring and technical guidance",
              desc: "Ongoing support for engineers, analysts, or researchers.",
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
          <li>Initial discussion to understand context and goals</li>
          <li>Review of existing data, code, or architecture</li>
          <li>Identify gaps, risks, and improvement opportunities</li>
          <li>Deliver recommendations or training materials</li>
          <li>Interactive session with Q&amp;A and hands-on examples</li>
          <li>Optional follow-up support</li>
        </ol>
      </section>

      {/* Section D: Deliverables */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">What you get</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Consultation notes or review summary</li>
          <li>Actionable recommendations and priorities</li>
          <li>Slides, notebooks, or example code for training</li>
          <li>Clear next-step roadmap</li>
        </ul>
      </section>

      {/* Section E: Featured Projects */}
      <section id="featured-projects" className="mb-10 mt-14">
        <h2 className="text-2xl font-semibold mb-6">Related Projects</h2>

        {featuredProjects.length === 0 ? (
          <p className="text-gray-400">No related projects yet.</p>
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
      </section>

      {/* Section F: CTA */}
      <section className="mt-14">
        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">Ready to talk?</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Email me what your team is struggling with and what you want to learn.
            I will suggest a focused consulting or training format.
          </p>

          <p className="font-semibold mb-2">What to prepare</p>
          <ul className="list-disc list-inside space-y-1 text-gray-400 mb-4">
            <li>Team background and experience level</li>
            <li>Topics or skills you want to focus on</li>
            <li>Current challenges or blockers</li>
            <li>Preferred session format and duration</li>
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
