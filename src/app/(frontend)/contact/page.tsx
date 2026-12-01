// app/contact/page.tsx
export const dynamic = "force-dynamic";

import Container from "@/components/layout/Container";
import { Envelope, Linkedin, Github, Instagram } from "react-bootstrap-icons";
import { getSiteSettings, buildMailto } from "@/lib/settings";

export default async function ContactPage() {
  const { contactEmail, socials, contactPage } = await getSiteSettings();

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
        <p className="text-gray-300 leading-relaxed whitespace-pre-line">
          {contactPage.intro}
        </p>
      </div>

      {/* Primary contact */}
      <section className="mb-14">
        <h2 className="text-2xl font-semibold mb-4">
          Primary contact
        </h2>

        <div className="bg-surface border border-border-subtle rounded-sm px-6 py-6 shadow">
          <div className="flex items-center gap-3 mb-4 text-[#c1ff72]">
            <Envelope className="text-2xl" />
            <span className="font-medium">Email</span>
          </div>

          <p className="text-gray-300 mb-6 whitespace-pre-line">
            {contactPage.primaryNote}
          </p>

          <a
            href={buildMailto(contactEmail, contactPage.mailtoSubject, contactPage.mailtoBody)}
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

        <div className="bg-surface border border-border-subtle rounded-sm px-6 py-6 shadow">
          <ul className="list-disc list-inside space-y-3 text-gray-300">
            {contactPage.include.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <p className="text-sm text-gray-400 mt-4">{contactPage.includeNote}</p>
        </div>
      </section>

      {/* Other channels */}
      <section className="mb-14">
        <h2 className="text-2xl font-semibold mb-4">
            Other places you can find me
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <a
            href={socials.linkedin}
            target="_blank"
            className="bg-surface border border-border-subtle rounded-sm px-6 py-5 shadow hover:shadow-[#c1ff72] transition"
            >
            <div className="flex items-center gap-3 mb-2">
                <Linkedin className="text-[#c1ff72] text-2xl" />
                <span className="font-medium">LinkedIn</span>
            </div>
            <p className="text-sm text-gray-400">
                {contactPage.channels.linkedin}
            </p>
            </a>

            <a
            href={socials.github}
            target="_blank"
            className="bg-surface border border-border-subtle rounded-sm px-6 py-5 shadow hover:shadow-[#c1ff72] transition"
            >
            <div className="flex items-center gap-3 mb-2">
                <Github className="text-[#c1ff72] text-2xl" />
                <span className="font-medium">GitHub</span>
            </div>
            <p className="text-sm text-gray-400">
                {contactPage.channels.github}
            </p>
            </a>

            <a
            href={socials.instagram}
            target="_blank"
            className="bg-surface border border-border-subtle rounded-sm px-6 py-5 shadow hover:shadow-[#c1ff72] transition"
            >
            <div className="flex items-center gap-3 mb-2">
                <Instagram className="text-[#c1ff72] text-2xl" />
                <span className="font-medium">Instagram</span>
            </div>
            <p className="text-sm text-gray-400">
                {contactPage.channels.instagram}
            </p>
            </a>
        </div>
        </section>


      {/* Availability */}
      <section>
        <div className="bg-surface border border-border-subtle rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">
            Availability
          </h2>
          <p className="text-gray-300 leading-relaxed whitespace-pre-line">
            {contactPage.availability}
          </p>
        </div>
      </section>
    </Container>
  );
}
