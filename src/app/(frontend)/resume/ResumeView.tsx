"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import { CheckCircleFill } from "react-bootstrap-icons";
import type { ResolvedResume } from "@/lib/resume";

type ResumeViewProps = {
  resume: ResolvedResume;
  contact: { email: string; linkedin?: string; github?: string };
};

export default function ResumeView({ resume, contact }: ResumeViewProps) {
  const contactItems = [
    `Email: ${contact.email}`,
    `Location: ${resume.contact.location}`,
    `Website: ${resume.contact.website}`,
    contact.linkedin ? `LinkedIn: ${contact.linkedin}` : null,
    contact.github ? `GitHub: ${contact.github}` : null,
  ].filter((v): v is string => Boolean(v));

  return (
    <Container className="py-30 md:pt-40 pb-20">
      <div className="max-w-6xl mx-auto space-y-14">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-[#c1ff72]"
        >
          Resume
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column */}
          <div className="space-y-10">
            <Section title="Contact">
              <InfoList items={contactItems} />
            </Section>

            <Section title="Skills">
              <InfoList items={resume.skills} />
            </Section>

            <Section title="Tools & Stack">
              <InfoList items={resume.tools} />
            </Section>

            <Section title="Languages">
              <InfoList items={resume.languages} />
            </Section>

            {resume.awards.length > 0 && (
              <Section title="Awards">
                <InfoList items={resume.awards} />
              </Section>
            )}
          </div>

          {/* Right Column (spans 2 cols on desktop) */}
          <div className="md:col-span-2 space-y-10">
            <Section title="Summary">
              <p className="text-gray-300 text-sm leading-relaxed">{resume.summary}</p>
            </Section>

            <Section title="Professional Experience">
              {resume.experience.map((job, i) => (
                <Job key={i} title={job.title} time={job.time} bullets={job.bullets} />
              ))}
            </Section>

            <Section title="Education">
              {resume.education.map((ed, i) => (
                <div key={i} className="mb-4">
                  <p className="text-white font-semibold text-sm">{ed.degree}</p>
                  {ed.institution && <p className="text-gray-400 text-sm">{ed.institution}</p>}
                  {ed.note && <p className="italic text-sm text-gray-400">{ed.note}</p>}
                </div>
              ))}
            </Section>
          </div>
        </div>

        {/* Skill Bars */}
        <Section title="Skill Proficiency">
          <div className="space-y-5">
            {resume.skillProficiency.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-surface-subtle h-3 rounded">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1 }}
                    className="bg-[#c1ff72] h-full rounded"
                  />
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Certificates */}
        <Section title="Certificates">
          <div className="space-y-6">
            {resume.certificates.map((cert) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-surface rounded-md p-4 border border-border-subtle"
              >
                <div className="flex items-center gap-2 mb-2 text-[#c1ff72]">
                  <CheckCircleFill className="w-4 h-4" />
                  <h3 className="font-bold">{cert.title}</h3>
                </div>
                <p className="text-gray-400 text-sm italic mb-1">
                  Issued by {cert.issuedBy}
                  {cert.year ? ` · ${cert.year}` : ""}
                </p>
                <p className="text-gray-300 text-sm">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </Section>
      </div>
    </Container>
  );
}

// --- Reusable Components ---
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-3 text-white">{title}</h2>
      {children}
    </section>
  );
}

function InfoList({ items }: { items: string[] }) {
  return (
    <ul className="text-gray-400 text-sm space-y-1">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function Job({ title, time, bullets }: { title: string; time: string; bullets: string[] }) {
  return (
    <div className="mb-6">
      <h3 className="font-semibold text-white text-sm">{title}</h3>
      <p className="italic text-gray-400 text-sm">{time}</p>
      <ul className="list-disc list-inside mt-1 text-gray-300 text-sm space-y-1">
        {bullets.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>
    </div>
  );
}
