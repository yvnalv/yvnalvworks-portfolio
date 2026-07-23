import { cache } from "react";
import { getPayloadClient } from "@/lib/content";
import type { Resume } from "@/payload-types";

/**
 * Resolved, always-defined resume content for the /resume page. Falls back to
 * the previous hard-coded values so the page renders identically even before
 * the global is filled. Contact email + GitHub/LinkedIn are NOT here — the page
 * reads those from site-settings (see getSiteSettings).
 */
export type ResolvedResume = {
  contact: { location: string; website: string };
  skills: string[];
  tools: string[];
  languages: string[];
  awards: string[];
  summary: string;
  experience: { title: string; time: string; bullets: string[] }[];
  education: { degree: string; institution: string; note: string }[];
  skillProficiency: { name: string; level: number }[];
  certificates: { title: string; issuedBy: string; year?: number; description: string }[];
};

export const RESUME_DEFAULTS: ResolvedResume = {
  contact: { location: "Jakarta, Indonesia", website: "yvnalvworks.com" },
  skills: [
    "Data Science, Machine Learning",
    "System Architecture",
    "Software Development",
    "Computer Vision",
    "REST API, SQL/NoSQL, Web Scraping",
    "Real-Time Systems, IoT Integration",
    "Cloud Deployment, CI/CD",
  ],
  tools: [
    "Python, TypeScript, C#, SQL",
    "Next.js, ASP.NET Core, Express.js",
    ".NET, TailwindCSS, Bootstrap",
    "PostgreSQL, MongoDB, SQL Server",
    "AWS, Docker, Git, Vercel, Azure",
  ],
  languages: [
    "Indonesian - Native",
    "English – Professional Working Proficiency",
    "Japanese – Intermediate Proficiency",
  ],
  awards: [
    "2nd Winner of Panasonic Asia Pacific Cost Buster Competition in Singapore",
  ],
  summary:
    "Innovative and results-driven professional with 5+ years of experience in data-driven software engineering, data science, and machine learning. Proven ability to design and deploy intelligent systems that extract insights, automate workflows, and support strategic decision-making. Skilled in building robust APIs, scalable web applications, and efficient data pipelines. Experienced in professional web scraping, collecting and processing large-scale structured and unstructured data from diverse sources. Passionate about turning data into actionable value through clean architecture, machine learning models, and end-to-end deployment solutions.",
  experience: [
    {
      title: "Data Scientist – Freelance & Project-based",
      time: "2020 – Present",
      bullets: [
        "Built industrial energy monitoring system combining real-time IoT data ingestion, forecasting, and anomaly detection.",
        "Designed robust data pipelines to collect electricity usage (voltage, current, power factor) via ESP32 devices and MQTT, storing time-series data in SQL Server.",
        "Built and deployed ML models to forecast energy consumption, detect abnormal patterns, and enable proactive energy management.",
        "Built a web scraping pipeline to collect used car pricing data from one of Indonesia’s largest car e-commerce platforms. Performed data cleaning, preprocessing, and exploratory analysis to uncover market trends and pricing patterns.",
      ],
    },
    {
      title: "Production Innovation & Digital Transformation",
      time: "2012 – Present",
      bullets: [
        "Actively contributed in roadmap planning, developing, and deploying digital solutions as part of the company’s digital transformation, achieved 30% manual process reduction.",
        "Developed end-to-end web apps using ASP.NET Core + SignalR & SQL Server for real-time spare parts inventory control solutions and BI dashboards. Save 80% from the manual transaction time & eliminate paper usage.",
        "Built C#/.NET Core desktop applications for real-time production line monitoring. Enabled early detection of bottlenecks and deviations using rule-based logic and statistical methods, empowering supervisors with actionable insights to improve takt time, line balance, and overall equipment efficiency (OEE).",
        "Designed and deployed REST APIs to unify inventory and maintenance data, enabling predictive maintenance through time-series analysis and anomaly detection on equipment usage patterns.",
      ],
    },
    {
      title: " Panasonic Technical College Japan",
      time: "2018 – 2019",
      bullets: [
        "Specialized comprehensive program blending technical skills, business management, and industry 4.0 practices.",
        "Gained hands-on experience in IoT development, smart manufacturing, and digital transformation projects.",
        "Trained in a Japanese environment, gaining cross-cultural communication skills and a high standard of discipline",
      ],
    },
  ],
  education: [
    {
      degree: "Associate Degree in Information Systems",
      institution: "Universitas Bina Sarana Informatika, 2011 – 2015",
      note: "GPA: 3.25 / 4.0",
    },
  ],
  skillProficiency: [
    { name: "Python", level: 95 },
    { name: "Machine Learning", level: 90 },
    { name: ".NET", level: 90 },
    { name: "Computer Vision", level: 85 },
    { name: "SQL", level: 80 },
    { name: "IoT Integration", level: 70 },
  ],
  certificates: [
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
  ],
};

const FALLBACK = RESUME_DEFAULTS;

/** Map an array of `{ text }` rows to a plain string[], falling back if empty. */
const lines = (rows: { text: string }[] | null | undefined, fallback: string[]): string[] =>
  rows && rows.length > 0 ? rows.map((r) => r.text) : fallback;

// Cached per request in case the page reads it more than once.
export const getResume = cache(async (): Promise<ResolvedResume> => {
  const payload = await getPayloadClient();
  const r = (await payload.findGlobal({ slug: "resume" })) as Resume;

  return {
    contact: {
      location: r?.contact?.location || FALLBACK.contact.location,
      website: r?.contact?.website || FALLBACK.contact.website,
    },
    skills: lines(r?.skills, FALLBACK.skills),
    tools: lines(r?.tools, FALLBACK.tools),
    languages: lines(r?.languages, FALLBACK.languages),
    awards: lines(r?.awards, FALLBACK.awards),
    summary: r?.summary || FALLBACK.summary,
    experience:
      r?.experience && r.experience.length > 0
        ? r.experience.map((e) => ({
            title: e.title,
            time: e.time,
            bullets: (e.bullets ?? []).map((b) => b.text),
          }))
        : FALLBACK.experience,
    education:
      r?.education && r.education.length > 0
        ? r.education.map((e) => ({
            degree: e.degree,
            institution: e.institution || "",
            note: e.note || "",
          }))
        : FALLBACK.education,
    skillProficiency:
      r?.skillProficiency && r.skillProficiency.length > 0
        ? r.skillProficiency.map((s) => ({ name: s.name, level: s.level }))
        : FALLBACK.skillProficiency,
    certificates:
      r?.certificates && r.certificates.length > 0
        ? r.certificates.map((c) => ({
            title: c.title,
            issuedBy: c.issuedBy,
            year: c.year ?? undefined,
            description: c.description || "",
          }))
        : FALLBACK.certificates,
  };
});
