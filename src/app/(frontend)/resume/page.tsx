// src/app/resume/page.tsx
"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import { CheckCircleFill } from "react-bootstrap-icons";

const skills = [
  { name: "Python", level: 95 },
  { name: "Machine Learning", level: 90 },
  { name: ".NET", level: 90 },
  { name: "Computer Vision", level: 85 },
  { name: "SQL", level: 80 },
  { name: "IoT Integration", level: 70 },
];

const certificates = [
  {
    title: "Data Scientist Professional Certificate",
    issuedBy: "Datacamp",
    year: 2025,
    description:
      "Completed advanced curriculum covering supervised and unsupervised machine learning, model evaluation, feature engineering, and real-world applications of classification, regression, and clustering. Gained hands-on experience with tools such as scikit-learn, XGBoost, and SQL for data-driven problem solving at scale.",
  },
  {
    title: "Data Scientist Associate Certificate",
    issuedBy: "Datacamp",
    year: 2025,
    description:
      "Validated foundational skills in Python, data manipulation (pandas), data visualization (Matplotlib & Seaborn), statistical thinking, and introductory machine learning. Demonstrated capability to work through the full data science lifecycle from data cleaning to insights.",
  },
  {
    title: "Cloud Practitioner Essentials (AWS)",
    issuedBy: "Dicoding",
    year: 2023,
    description:
      "Gained foundational knowledge of AWS cloud services, global infrastructure, security best practices, pricing models, and deployment strategies. Developed understanding of core services such as EC2, S3, RDS, and IAM, and how to leverage the cloud for scalable, cost-effective solutions.Focused on building, evaluating, and deploying ML models on Azure platform.",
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
                "Email: yvnalvworks@gmail.com",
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
                "System Architecture",
                "Software Development",
                "Computer Vision",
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
                ".NET, TailwindCSS, Bootstrap",
                "PostgreSQL, MongoDB, SQL Server",
                "AWS, Docker, Git, Vercel, Azure",
              ]} />
            </Section>

            {/* Languages */}
            <Section title="Languages">
              <InfoList items={[
                "Indonesian - Native",
                "English – Professional Working Proficiency",
                "Japanese – Intermediate Proficiency",
              ]} />
            </Section>

            {/* Awards */}
            <Section title="Awards">
              <InfoList items={[
                "2nd Winner of Panasonic Asia Pacific Cost Buster Competition in Singapore",
              ]} />
            </Section>
          </div>

          {/* Right Column (spans 2 cols on desktop) */}
          <div className="md:col-span-2 space-y-10">
            {/* Summary */}
            <Section title="Summary">
              <p className="text-gray-300 text-sm leading-relaxed">
                Innovative and results-driven professional with 5+ years of experience in data-driven software engineering, data science, and machine learning. Proven ability to design and deploy intelligent systems that extract insights, automate workflows, and support strategic decision-making. Skilled in building robust APIs, scalable web applications, and efficient data pipelines. Experienced in professional web scraping, collecting and processing large-scale structured and unstructured data from diverse sources. Passionate about turning data into actionable value through clean architecture, machine learning models, and end-to-end deployment solutions.
              </p>
            </Section>

            {/* Experience */}
            <Section title="Professional Experience">
              <Job
                title="Data Scientist – Freelance & Project-based"
                time="2020 – Present"
                bullets={[
                  "Built industrial energy monitoring system combining real-time IoT data ingestion, forecasting, and anomaly detection.",
                  "Designed robust data pipelines to collect electricity usage (voltage, current, power factor) via ESP32 devices and MQTT, storing time-series data in SQL Server.",
                  "Built and deployed ML models to forecast energy consumption, detect abnormal patterns, and enable proactive energy management.",
                  "Built a web scraping pipeline to collect used car pricing data from one of Indonesia’s largest car e-commerce platforms. Performed data cleaning, preprocessing, and exploratory analysis to uncover market trends and pricing patterns.",
                ]}
              />
              <Job
                title="Production Innovation & Digital Transformation"
                time="2012 – Present"
                bullets={[
                  "Actively contributed in roadmap planning, developing, and deploying digital solutions as part of the company’s digital transformation, achieved 30% manual process reduction.",
                  "Developed end-to-end web apps using ASP.NET Core + SignalR & SQL Server for real-time spare parts inventory control solutions and BI dashboards. Save 80% from the manual transaction time & eliminate paper usage.",
                  "Built C#/.NET Core desktop applications for real-time production line monitoring. Enabled early detection of bottlenecks and deviations using rule-based logic and statistical methods, empowering supervisors with actionable insights to improve takt time, line balance, and overall equipment efficiency (OEE).",
                  "Designed and deployed REST APIs to unify inventory and maintenance data, enabling predictive maintenance through time-series analysis and anomaly detection on equipment usage patterns.",
                ]}
              />              
              <Job
                title=" Panasonic Technical College Japan"
                time="2018 – 2019"
                bullets={[
                  "Specialized comprehensive program blending technical skills, business management, and industry 4.0 practices.",
                  "Gained hands-on experience in IoT development, smart manufacturing, and digital transformation projects.",
                  "Trained in a Japanese environment, gaining cross-cultural communication skills and a high standard of discipline",
                ]}
              />
            </Section>

            {/* Education */}
            <Section title="Education">
              <p className="text-white font-semibold text-sm"> Associate Degree in Information Systems</p>
              <p className="text-gray-400 text-sm"> Universitas Bina Sarana Informatika, 2011 – 2015</p>
              <p className="italic text-sm text-gray-400">GPA: 3.25 / 4.0</p>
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
