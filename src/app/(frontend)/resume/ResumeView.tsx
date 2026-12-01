"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import type { ResolvedResume } from "@/lib/resume";

type ResumeViewProps = {
  resume: ResolvedResume;
  contact: { email: string; linkedin?: string; github?: string };
};

export default function ResumeView({ resume, contact }: ResumeViewProps) {
  const contactItems = [
    { label: "Email", value: contact.email },
    { label: "Location", value: resume.contact.location },
    { label: "Website", value: resume.contact.website },
    contact.linkedin ? { label: "LinkedIn", value: contact.linkedin } : null,
    contact.github ? { label: "GitHub", value: contact.github } : null,
  ].filter((v): v is { label: string; value: string } => Boolean(v));

  return (
    <Container className="py-16 md:py-24">
      <div className="space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-ink-muted">
              Resume / Curriculum Vitae
            </span>
            <motion.h1
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="text-[clamp(2rem,4.6vw,3.3rem)] font-semibold tracking-[-0.04em] leading-[1.1] text-white mt-2"
            >
              Yovan Alvianto
            </motion.h1>
            <p className="text-ink-secondary mt-2">
              {resume.contact.location}
            </p>
          </div>
          <a
            href={`mailto:${contact.email}?subject=Resume%20Inquiry`}
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-sm font-semibold transition-colors"
          >
            Contact via Email
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-8">
          {/* Left sidebar */}
          <aside className="rounded-2xl border border-line bg-surface p-6 space-y-8 self-start">
            <Section title="Contact">
              <dl className="space-y-2 text-sm">
                {contactItems.map((item) => (
                  <div key={item.label} className="grid gap-0.5">
                    <dt className="font-mono text-xs text-ink-muted">{item.label}</dt>
                    <dd className="text-ink-secondary break-all">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title="Skills">
              <TagList items={resume.skills} />
            </Section>

            <Section title="Tools & Stack">
              <TagList items={resume.tools} />
            </Section>

            <Section title="Languages">
              <ul className="text-ink-secondary text-sm space-y-1">
                {resume.languages.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </Section>

            {resume.awards.length > 0 && (
              <Section title="Awards">
                <ul className="text-ink-secondary text-sm space-y-1.5 list-disc pl-4">
                  {resume.awards.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </Section>
            )}
          </aside>

          {/* Main column */}
          <div className="space-y-10 min-w-0">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 space-y-8">
              <Section title="Summary">
                <p className="text-ink-secondary text-[0.95rem] leading-relaxed">
                  {resume.summary}
                </p>
              </Section>

              <Section title="Professional Experience">
                <div className="space-y-6">
                  {resume.experience.map((job, i) => (
                    <div
                      key={i}
                      className={i > 0 ? "pt-6 border-t border-line-subtle" : ""}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-semibold text-white text-base">
                          {job.title}
                        </h3>
                        <span className="font-mono text-xs text-ink-muted">
                          {job.time}
                        </span>
                      </div>
                      <ul className="list-disc pl-5 mt-2.5 text-ink-secondary text-sm space-y-1.5 leading-relaxed">
                        {job.bullets.map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Section>

              <Section title="Education">
                <div className="space-y-4">
                  {resume.education.map((ed, i) => (
                    <div key={i}>
                      <p className="text-white font-semibold text-sm">{ed.degree}</p>
                      {ed.institution && (
                        <p className="text-ink-secondary text-sm">{ed.institution}</p>
                      )}
                      {ed.note && (
                        <p className="text-ink-muted text-sm mt-0.5">{ed.note}</p>
                      )}
                    </div>
                  ))}
                </div>
              </Section>
            </div>

            {/* Skill Proficiency */}
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <Section title="Skill Proficiency">
                <div className="space-y-4">
                  {resume.skillProficiency.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-ink">{skill.name}</span>
                        <span className="font-mono text-xs text-ink-muted">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-elevated border border-line-subtle h-2 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 0.8 }}
                          className="bg-accent h-full rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Section>
            </div>

            {/* Certificates */}
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <Section title="Certificates">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {resume.certificates.map((cert) => (
                    <div
                      key={cert.title}
                      className="rounded-xl p-4 bg-elevated border border-line"
                    >
                      <h3 className="font-semibold text-white text-sm">
                        {cert.title}
                      </h3>
                      <p className="font-mono text-xs text-accent mt-1">
                        {cert.issuedBy}
                        {cert.year ? ` / ${cert.year}` : ""}
                      </p>
                      <p className="text-ink-secondary text-sm mt-2 leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-3">
        {title}
      </h2>
      {children}
    </section>
  );
}

function TagList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item, i) => (
        <span
          key={i}
          className="font-mono text-xs px-2 py-1 rounded-[5px] border border-line bg-elevated text-ink-secondary"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
