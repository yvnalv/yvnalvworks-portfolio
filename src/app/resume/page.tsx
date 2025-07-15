// src/app/resume/page.tsx
"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import { CheckCircleFill } from "react-bootstrap-icons";

const skills = [
  { name: "Python", level: 90 },
  { name: "JavaScript/TypeScript", level: 85 },
  { name: "C# / ASP.NET", level: 80 },
  { name: "SQL", level: 75 },
  { name: "Machine Learning", level: 85 },
  { name: "IoT Integration", level: 70 },
];

const certificates = [
  {
    title: "TensorFlow Developer Certificate",
    issuedBy: "DeepLearning.AI",
    year: 2024,
    description:
      "Covered neural networks, computer vision, and deployment using TensorFlow ecosystem.",
  },
  {
    title: "Microsoft Certified: Azure Data Scientist Associate",
    issuedBy: "Microsoft",
    year: 2023,
    description:
      "Focused on building, evaluating, and deploying ML models on Azure platform.",
  },
];

export default function ResumePage() {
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
            {/* Contact */}
            <Section title="Contact">
              <InfoList items={[
                "Email: yvnalv@gmail.com",
                // "Phone: +62-812-3456-7890",
                "Location: Jakarta, Indonesia",
                "Website: yvnalvworks.com",
                "LinkedIn: https://www.linkedin.com/in/yovan-alvianto/",
                "GitHub: github.com/yvnalv",
              ]} />
            </Section>

            {/* Skills */}
            <Section title="Skills">
              <InfoList items={[
                "Data Science, Machine Learning",
                "Full-Stack Software Development",
                "REST API, SQL/NoSQL, Web Scraping",
                "Real-Time Systems, IoT Integration",
                "Cloud Deployment, CI/CD",
              ]} />
            </Section>

            {/* Tools & Stack */}
            <Section title="Tools & Stack">
              <InfoList items={[
                "Python, TypeScript, C#, SQL",
                "Next.js, ASP.NET Core, Express.js",
                "TailwindCSS, Bootstrap",
                "PostgreSQL, MongoDB, Firebase",
                "Docker, Git, Vercel, Azure",
              ]} />
            </Section>
          </div>

          {/* Right Column (spans 2 cols on desktop) */}
          <div className="md:col-span-2 space-y-10">
            {/* Summary */}
            <Section title="Summary">
              <p className="text-gray-300 text-sm leading-relaxed">
                Experienced Data Scientist & Software Engineer with a strong background in full-stack development, machine learning, and IoT system integration. Proven ability to build scalable, data-driven applications and real-time dashboards for SMEs and enterprises.
              </p>
            </Section>

            {/* Experience */}
            <Section title="Experience">
              <Job
                title="Software Engineer – Freelance"
                time="2022 – Present"
                bullets={[
                  "Developed custom inventory systems and web dashboards for SMEs",
                  "Built full-stack energy monitoring systems with IoT integration",
                  "Deployed ML models via REST API for business applications",
                ]}
              />
              <Job
                title="Data Scientist – Project-based"
                time="2021 – 2022"
                bullets={[
                  "Performed EDA, cleaning, and modeling of real-world datasets",
                  "Delivered accurate ML models and visualized insights for stakeholders",
                  "Worked in agile teams with Git, Docker, and cloud environments",
                ]}
              />
            </Section>

            {/* Education */}
            <Section title="Education">
              <p className="text-white font-semibold text-sm">Bachelor of Computer Science</p>
              <p className="text-gray-400 text-sm">Universitas [Your School Name], 2017 – 2021</p>
              <p className="italic text-sm text-gray-400">GPA: 3.8 / 4.0</p>
            </Section>
          </div>
        </div>

        {/* Skill Bars */}
        <Section title="Skill Proficiency">
          <div className="space-y-5">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-zinc-800 h-3 rounded">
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
            {certificates.map((cert) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-zinc-900 rounded-md p-4 border border-zinc-700"
              >
                <div className="flex items-center gap-2 mb-2 text-[#c1ff72]">
                  <CheckCircleFill className="w-4 h-4" />
                  <h3 className="font-bold">{cert.title}</h3>
                </div>
                <p className="text-gray-400 text-sm italic mb-1">
                  Issued by {cert.issuedBy} · {cert.year}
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
