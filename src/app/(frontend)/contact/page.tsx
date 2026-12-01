export const dynamic = "force-dynamic";

import Container from "@/components/layout/Container";
import CopyEmailButton from "@/components/sections/CopyEmailButton";
import { getSiteSettings, buildMailto } from "@/lib/settings";

export default async function ContactPage() {
  const { contactEmail, socials, contactPage } = await getSiteSettings();
  const mailto = buildMailto(
    contactEmail,
    contactPage.mailtoSubject,
    contactPage.mailtoBody,
  );

  return (
    <Container className="py-16 md:py-24">
      <div className="max-w-3xl mb-12">
        <span className="font-mono text-xs text-ink-muted">
          Contact / Inquiries
        </span>
        <h1 className="text-[clamp(2rem,4.6vw,3.3rem)] font-semibold tracking-[-0.04em] leading-[1.1] text-white mt-2 mb-4">
          Let&apos;s talk.
        </h1>
        <p className="text-ink-secondary leading-relaxed whitespace-pre-line text-[0.98rem]">
          {contactPage.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        {/* Primary contact */}
        <section className="rounded-2xl border border-line bg-surface p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <span className="font-mono text-xs text-accent">Primary Contact</span>
            <h2 className="text-xl font-semibold text-white mt-1.5 mb-3">
              {contactEmail}
            </h2>
            <p className="text-ink-secondary text-sm leading-relaxed whitespace-pre-line">
              {contactPage.primaryNote}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={mailto}
              className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-sm font-semibold transition-colors"
            >
              Email Me
            </a>
            <CopyEmailButton email={contactEmail} />
          </div>
        </section>

        {/* What to include */}
        <section className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <span className="font-mono text-xs text-ink-muted">Brief Checklist</span>
          <h2 className="text-xl font-semibold text-white mt-1.5 mb-3">
            What to include in your message
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-ink-secondary text-sm leading-relaxed">
            {contactPage.include.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <p className="text-xs text-ink-muted mt-4">{contactPage.includeNote}</p>
        </section>
      </div>

      {/* Other channels */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-white mb-4">
          Other places you can find me
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {socials.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-line hover:border-line-strong bg-surface p-6 transition-colors"
            >
              <span className="font-mono text-xs text-accent">LinkedIn</span>
              <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
                {contactPage.channels.linkedin}
              </p>
            </a>
          )}
          {socials.github && (
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-line hover:border-line-strong bg-surface p-6 transition-colors"
            >
              <span className="font-mono text-xs text-accent">GitHub</span>
              <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
                {contactPage.channels.github}
              </p>
            </a>
          )}
          {socials.instagram && (
            <a
              href={socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-line hover:border-line-strong bg-surface p-6 transition-colors"
            >
              <span className="font-mono text-xs text-accent">Instagram</span>
              <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
                {contactPage.channels.instagram}
              </p>
            </a>
          )}
        </div>
      </section>

      {/* Availability */}
      <section className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-white mb-2">Availability</h2>
        <p className="text-ink-secondary text-sm leading-relaxed whitespace-pre-line">
          {contactPage.availability}
        </p>
      </section>
    </Container>
  );
}
