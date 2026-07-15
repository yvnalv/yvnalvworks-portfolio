// app/contact/page.tsx
"use client";

import Container from "@/components/layout/Container";
import { Envelope, Linkedin, Github, Instagram } from "react-bootstrap-icons";

const EMAIL = "yvnalv@gmail.com";

export default function ContactPage() {
  const subject = "Project Inquiry";
  const body =
    "Hi Yovan,%0D%0A%0D%0A" +
    "I’d like to discuss a potential project.%0D%0A%0D%0A" +
    "Brief description of the problem:%0D%0A" +
    "Type of service needed (Data, AI, CV, Software, Consulting):%0D%0A" +
    "Current data or system (if any):%0D%0A" +
    "Expected outcome:%0D%0A" +
    "Timeline:%0D%0A%0D%0A" +
    "Best regards,";

  return (
    <Container className="py-30 md:py-40">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <span className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
          Contact
        </span>
        <h1 className="text-3xl md:text-5xl font-bold mt-2 mb-4">
          Let’s Talk
        </h1>
        <p className="text-gray-300 leading-relaxed">
          If you’re working on a data, AI, computer vision, or software project
          and need a reliable technical partner, feel free to reach out.
          I work best with clear problems and practical goals.
        </p>
      </div>

      {/* Primary contact */}
      <section className="mb-14">
        <h2 className="text-2xl font-semibold mb-4">
          Primary contact
        </h2>

        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <div className="flex items-center gap-3 mb-4 text-[#c1ff72]">
            <Envelope className="text-2xl" />
            <span className="font-medium">Email</span>
          </div>

          <p className="text-gray-300 mb-6">
            The best way to contact me is by email. This allows me to understand
            your context properly and respond with useful feedback.
          </p>

          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`}
            className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
          >
            Email me
          </a>
        </div>
      </section>

      {/* What to include */}
      <section className="mb-14">
        <h2 className="text-2xl font-semibold mb-4">
          What to include in your message
        </h2>

        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <ul className="list-disc list-inside space-y-3 text-gray-300">
            <li>Short description of the problem you want to solve</li>
            <li>Type of service you are looking for</li>
            <li>Any existing data, system, or workflow</li>
            <li>Expected output (dashboard, API, model, automation, etc.)</li>
            <li>Timeline or deadline, if any</li>
          </ul>

          <p className="text-sm text-gray-400 mt-4">
            Even rough or incomplete information is fine. Clarity improves after the first discussion.
          </p>
        </div>
      </section>

      {/* Other channels */}
      <section className="mb-14">
        <h2 className="text-2xl font-semibold mb-4">
            Other places you can find me
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <a
            href="https://www.linkedin.com/in/yovan-alvianto/"
            target="_blank"
            className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-5 shadow hover:shadow-[#c1ff72] transition"
            >
            <div className="flex items-center gap-3 mb-2">
                <Linkedin className="text-[#c1ff72] text-2xl" />
                <span className="font-medium">LinkedIn</span>
            </div>
            <p className="text-sm text-gray-400">
                Professional background, experience, and project discussions.
            </p>
            </a>

            <a
            href="https://github.com/yvnalv"
            target="_blank"
            className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-5 shadow hover:shadow-[#c1ff72] transition"
            >
            <div className="flex items-center gap-3 mb-2">
                <Github className="text-[#c1ff72] text-2xl" />
                <span className="font-medium">GitHub</span>
            </div>
            <p className="text-sm text-gray-400">
                Code samples, experiments, and technical projects.
            </p>
            </a>

            <a
            href="https://www.instagram.com/yvnalvworks"
            target="_blank"
            className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-5 shadow hover:shadow-[#c1ff72] transition"
            >
            <div className="flex items-center gap-3 mb-2">
                <Instagram className="text-[#c1ff72] text-2xl" />
                <span className="font-medium">Instagram</span>
            </div>
            <p className="text-sm text-gray-400">
                Behind-the-scenes work, experiments, and project insights.
            </p>
            </a>
        </div>
        </section>


      {/* Availability */}
      <section>
        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">
            Availability
          </h2>
          <p className="text-gray-300 leading-relaxed">
            I typically respond within 1–2 business days.
            For well-scoped inquiries, I can usually provide an initial direction
            or next steps in the first reply.
          </p>
        </div>
      </section>
    </Container>
  );
}
