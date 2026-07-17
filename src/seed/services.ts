/**
 * The original 9 hard-coded service pages, expressed as CMS data.
 * Slugs match the previous URLs exactly. `featuredProjects` holds project
 * slugs; the seed resolves them to relationship IDs.
 */

export type ServiceSeed = {
  title: string;
  slug: string;
  summary: string;
  intro: string;
  tags: string[];
  icon: string;
  order: number;
  heroCtaLabel: string;
  outcomes: string[];
  useCases: { title: string; description: string }[];
  process: string[];
  deliverables: string[];
  featuredProjects: string[];
  projectsHeading: string;
  cta: { heading: string; body: string; prepare: string[] };
  inquirySubject: string;
  inquiryBody: string;
};

export const serviceSeed: ServiceSeed[] = [
  {
    title: "Data & Analytics",
    slug: "data-analytics",
    summary:
      "Turn raw data into clean datasets, dashboards, and decision-ready insights.",
    intro:
      "I help turn raw, scattered data into clear insights that support decisions. The focus is on practical analysis, clean visuals, and outputs that people can actually use.",
    tags: ["Data Collection", "Data Cleaning", "Exploratory Analysis", "Dashboards", "Insight Reporting"],
    icon: "GraphUp",
    order: 1,
    heroCtaLabel: "Discuss a project",
    outcomes: [
      "Clear answers to business and operational questions",
      "Reliable metrics and KPIs aligned to decisions",
      "Dashboards that improve visibility and response time",
      "Structured, reusable datasets",
      "Analysis that is easy to explain and defend",
    ],
    useCases: [
      { title: "Operational performance analysis", description: "Understand productivity, trends, and bottlenecks using real data." },
      { title: "Research and technical visualization", description: "Create clean, publication-ready visuals from complex datasets." },
      { title: "Business and market analysis", description: "Analyze pricing, behavior, or usage patterns to support decisions." },
      { title: "Monitoring and reporting", description: "Build dashboards for ongoing tracking and communication." },
    ],
    process: [
      "Clarify the question and decision context",
      "Review data availability and quality",
      "Clean, structure, and validate the data",
      "Perform analysis and visualization",
      "Translate findings into insights and actions",
      "Deliver reusable outputs and documentation",
    ],
    deliverables: [
      "Analysis report or insight summary",
      "Dashboards or visual outputs",
      "Clean datasets and calculation logic",
      "Reproducible notebooks or scripts",
      "Documentation for future use",
    ],
    featuredProjects: ["price-tracker", "genome-visualization", "volto"],
    projectsHeading: "Featured Projects",
    cta: {
      heading: "Ready to get insights?",
      body: "Email me your data and the question you want to answer. I will help you decide the right analysis approach and outputs.",
      prepare: ["Business or research question", "Available data sources", "Who will use the results", "Preferred output format"],
    },
    inquirySubject: "Consultation Request - Data & Analytics",
    inquiryBody:
      "Hi Yovan,\n\nI'd like to discuss a data and analytics project.\n\nBusiness problem or question:\nData sources (CSV, DB, API, sensors):\nExpected output (dashboard, report, insights):\nDecision or action this should support:\n\nThanks!",
  },

  {
    title: "AI Systems & Model Deployment",
    slug: "ai-systems",
    summary:
      "Build machine learning systems that run in production via APIs, apps, or edge devices.",
    intro:
      "I build machine learning systems that go beyond experiments. Models are packaged into reliable services, deployed in real environments, and integrated with applications that people actually use.",
    tags: ["Machine Learning", "Prediction Systems", "Model Serving", "APIs", "Production Deployment"],
    icon: "Database",
    order: 2,
    heroCtaLabel: "Discuss a project",
    outcomes: [
      "Models that can be used via API or application",
      "Consistent and reproducible predictions",
      "Clear interfaces for integration",
      "Performance that meets real usage needs",
      "Systems that can be monitored and maintained",
    ],
    useCases: [
      { title: "Prediction APIs", description: "Serve models for pricing, forecasting, classification, or scoring." },
      { title: "Automation and decision support", description: "Embed predictions into workflows to reduce manual decisions." },
      { title: "Edge or on-device inference", description: "Run models locally when latency or connectivity matters." },
      { title: "Internal ML services", description: "Centralized models used across dashboards or applications." },
    ],
    process: [
      "Clarify the problem and success criteria",
      "Review data and modeling feasibility",
      "Train and evaluate models",
      "Package models into services or APIs",
      "Deploy and validate in real usage",
      "Document and hand over",
    ],
    deliverables: [
      "Deployed AI service or API",
      "Model files and versioning strategy",
      "Clear request and response schemas",
      "Deployment and usage documentation",
      "Optional demo UI",
    ],
    featuredProjects: ["car-price-prediction", "vialvision", "volto"],
    projectsHeading: "Featured Projects",
    cta: {
      heading: "Ready to deploy AI?",
      body: "Email me what you want to automate or predict. I will help you design a practical AI system that fits your environment.",
      prepare: ["Problem and expected output", "Available data", "Target environment", "Integration needs"],
    },
    inquirySubject: "Consultation Request - AI Systems & Deployment",
    inquiryBody:
      "Hi Yovan,\n\nI'd like to discuss an AI system or model deployment.\n\nProblem to solve:\nType of prediction or automation:\nData availability:\nTarget environment (API, edge, server):\nExpected users or integrations:\n\nThanks!",
  },

  {
    title: "Computer Vision",
    slug: "computer-vision",
    summary:
      "Detection, classification, and measurement from images or video for real-world use cases.",
    intro:
      "I build computer vision systems for detection, classification, and measurement optimized for real-world constraints like edge devices, production environments, and low-latency requirements.",
    tags: ["Detection", "Classification", "Edge AI", "Deployment", "Automation"],
    icon: "Eye",
    order: 3,
    heroCtaLabel: "Discuss a project",
    outcomes: [
      "Automated inspection and quality control to reduce manual checking",
      "Faster and more consistent detection for operational reliability",
      "Edge deployment (Raspberry Pi / Jetson) or server-based inference",
      "API + UI delivery (not only a model in a notebook)",
      "Reproducible pipeline with documentation and clean handover",
    ],
    useCases: [
      { title: "Defect detection & visual QC", description: "Automate inspection to detect defects and reduce operator subjectivity." },
      { title: "Counting & measurement", description: "Measure fill-level, presence/absence, and simple geometric metrics from images." },
      { title: "Edge AI deployment", description: "Run inference on-device with low latency and offline capability." },
      { title: "API-ready CV systems", description: "Expose inference through REST APIs and deliver web interfaces for users." },
    ],
    process: [
      "Scoping + success metrics (what “good” looks like)",
      "Data review + feasibility (quality, edge cases, constraints)",
      "Prototype (PoC) to validate model + pipeline",
      "Iteration + evaluation (precision/recall, latency, failure modes)",
      "Deployment (API/UI/Edge) and environment hardening",
      "Handover + documentation (reproducibility, maintainability)",
    ],
    deliverables: [
      "Working web demo (upload → prediction → visualized results)",
      "REST API + docs (OpenAPI-ready)",
      "Model weights + versioned configuration",
      "Deployment guide (Raspberry Pi / server)",
      "Optional training and knowledge transfer",
    ],
    featuredProjects: ["vialvision"],
    projectsHeading: "Featured Projects",
    cta: {
      heading: "Ready to talk?",
      body: "Email me with a short summary of your use case. The more context you provide, the faster I can advise the best approach.",
      prepare: ["Sample images/video (if available)", "Expected classes/labels", "Latency target", "Deployment environment (Pi/Jetson/Server)"],
    },
    inquirySubject: "Consultation Request - Computer Vision",
    inquiryBody:
      "Hi Yovan,\n\nI'd like to discuss a computer vision project.\n\nUse case:\nDataset availability (images/video):\nExpected classes/labels:\nDeployment target (Raspberry Pi / Jetson / Server):\nLatency target:\n\nThanks!",
  },

  {
    title: "Custom Software & Digital Transformation",
    slug: "custom-software",
    summary:
      "Digitize workflows with dashboards and operational systems that improve visibility and efficiency.",
    intro:
      "I design and build custom systems that replace manual, fragmented workflows with reliable digital tools. The focus is practical transformation that improves daily operations, visibility, and decision making.",
    tags: ["Process Digitization", "Operational Systems", "Dashboards", "Real-time Monitoring", "Automation"],
    icon: "CodeSlash",
    order: 4,
    heroCtaLabel: "Discuss a project",
    outcomes: [
      "Reduced manual work and duplicated processes",
      "Centralized and reliable operational data",
      "Real-time visibility into performance and bottlenecks",
      "Clear workflows for operators, supervisors, and managers",
      "Systems that scale with business growth",
    ],
    useCases: [
      { title: "Production and operations monitoring", description: "Track productivity, downtime, and performance in real time." },
      { title: "Inventory and asset management", description: "Digitize stock tracking, usage, and planning workflows." },
      { title: "Internal dashboards and admin tools", description: "Give teams a shared view of data and system status." },
      { title: "Process automation", description: "Automate repetitive tasks, validations, and reporting." },
    ],
    process: [
      "Understand current workflow and pain points",
      "Define scope, users, and success metrics",
      "Design system architecture and data model",
      "Build incrementally with feedback",
      "Deploy, validate, and document",
      "Support adoption and iteration",
    ],
    deliverables: [
      "Custom-built web or desktop application",
      "Integrated database and APIs",
      "Role-based access and workflows",
      "Deployment and maintenance guidance",
      "Clear documentation for teams",
    ],
    featuredProjects: ["prodigy", "volto", "sparesync"],
    projectsHeading: "Featured Projects",
    cta: {
      heading: "Ready to digitize your workflow?",
      body: "Email me your current process and challenges. I will help you design a practical system that fits your operations.",
      prepare: ["Current workflow description", "Main pain points", "Users and roles", "Desired outcomes"],
    },
    inquirySubject: "Consultation Request - Custom Software & Digital Transformation",
    inquiryBody:
      "Hi Yovan,\n\nI'd like to discuss a custom software or digital transformation project.\n\nCurrent workflow or process:\nMain pain points:\nUsers involved (roles):\nExisting systems (if any):\nGoals (efficiency, visibility, automation):\n\nThanks!",
  },

  {
    title: "Consulting & Training",
    slug: "consulting-training",
    summary:
      "Practical consulting, architecture reviews, and hands-on training for teams and individuals.",
    intro:
      "I help teams make better technical decisions through focused consulting and hands-on training. The goal is clarity, practical direction, and skills your team can use immediately.",
    tags: ["Technical Consulting", "Architecture Review", "ML & Data Workshops", "Hands-on Training", "Mentoring"],
    icon: "PersonLinesFill",
    order: 5,
    heroCtaLabel: "Discuss a session",
    outcomes: [
      "Clear technical direction and prioritized next steps",
      "Reduced trial-and-error in data and ML projects",
      "Teams that understand why decisions are made",
      "Improved confidence in architecture and tooling choices",
      "Transfer of practical skills, not just theory",
    ],
    useCases: [
      { title: "Project and architecture review", description: "Evaluate existing systems, pipelines, or models and identify improvements." },
      { title: "Data and ML strategy consulting", description: "Help define realistic use cases, scope, and success metrics." },
      { title: "Hands-on team workshops", description: "Practical sessions covering data analysis, ML, or deployment workflows." },
      { title: "Mentoring and technical guidance", description: "Ongoing support for engineers, analysts, or researchers." },
    ],
    process: [
      "Initial discussion to understand context and goals",
      "Review of existing data, code, or architecture",
      "Identify gaps, risks, and improvement opportunities",
      "Deliver recommendations or training materials",
      "Interactive session with Q&A and hands-on examples",
      "Optional follow-up support",
    ],
    deliverables: [
      "Consultation notes or review summary",
      "Actionable recommendations and priorities",
      "Slides, notebooks, or example code for training",
      "Clear next-step roadmap",
    ],
    featuredProjects: ["genome-visualization", "vialvision", "volto"],
    projectsHeading: "Related Projects",
    cta: {
      heading: "Ready to talk?",
      body: "Email me what your team is struggling with and what you want to learn. I will suggest a focused consulting or training format.",
      prepare: ["Team background and experience level", "Topics or skills you want to focus on", "Current challenges or blockers", "Preferred session format and duration"],
    },
    inquirySubject: "Consultation Request - Consulting & Training",
    inquiryBody:
      "Hi Yovan,\n\nI'd like to discuss consulting or training support.\n\nTeam background (engineering/data/non-technical):\nTopics of interest:\nCurrent challenges:\nPreferred format (workshop/mentoring/review):\n\nThanks!",
  },

  {
    title: "Data Collection",
    slug: "data-collection",
    summary:
      "Reliable pipelines from APIs, websites, and sensors into clean, structured datasets.",
    intro:
      "I build reliable data collection pipelines from APIs, websites, sensors, and operational systems, so you can turn raw signals into clean, structured datasets ready for analysis, dashboards, or machine learning.",
    tags: ["APIs", "Web Scraping", "IoT/Sensors", "ETL", "Automation"],
    icon: "Diagram3",
    order: 6,
    heroCtaLabel: "Discuss a project",
    outcomes: [
      "Automated data extraction and ingestion with reliable scheduling",
      "Clean, structured datasets ready for analysis and reporting",
      "Reduced manual data work and faster decision-making",
      "Monitoring and alerts for pipeline reliability",
      "Documentation and reproducible workflows",
    ],
    useCases: [
      { title: "Competitive price tracking", description: "Collect product prices and changes over time for insights and alerts." },
      { title: "Sensor / IoT ingestion", description: "Stream device data into a database for monitoring and analysis." },
      { title: "API integrations", description: "Connect internal/external APIs and unify data into one schema." },
      { title: "Operational reporting datasets", description: "Build datasets that power dashboards and machine learning." },
    ],
    process: [
      "Scope sources, access, and data model (what you need + why)",
      "Prototype extraction and validate data quality",
      "Build ingestion pipeline (ETL/ELT) and storage schema",
      "Add validation, retries, logging, and monitoring",
      "Deliver exports or integrations to downstream systems",
      "Document and handover with clear runbooks",
    ],
    deliverables: [
      "Automated pipeline (scripts/services) with scheduling",
      "Clean dataset schema + export options (DB/CSV/Parquet)",
      "Monitoring logs + failure alerts (optional)",
      "Documentation + handover",
    ],
    featuredProjects: ["price-tracker", "trashr", "volto"],
    projectsHeading: "Featured Projects",
    cta: {
      heading: "Ready to talk?",
      body: "Email me with your data source and desired output. I'll suggest the best approach.",
      prepare: ["Data sources and access method (API/website/sensors)", "Update frequency (real-time/daily)", "Expected volume and retention period", "Desired output format (DB/export/dashboard)"],
    },
    inquirySubject: "Consultation Request - Data Collection",
    inquiryBody:
      "Hi Yovan,\n\nI'd like to discuss a data collection project.\n\nData sources (API/website/sensors):\nFrequency (real-time/daily/weekly):\nVolume/scale:\nOutput format needed (DB/CSV/dashboard):\n\nThanks!",
  },

  {
    title: "Data Preprocessing",
    slug: "data-preprocessing",
    summary:
      "Clean, normalize, and transform raw data into analysis- and model-ready datasets.",
    intro:
      "I clean, normalize, and transform raw data into analysis- and model-ready datasets, so your dashboards, metrics, and machine learning results are built on reliable foundations.",
    tags: ["Cleaning", "Normalization", "Feature Engineering", "Data Quality", "Pipelines"],
    icon: "Cpu",
    order: 7,
    heroCtaLabel: "Discuss a project",
    outcomes: [
      "Higher data quality: fewer missing values, duplicates, and inconsistencies",
      "More reliable KPIs and dashboards (less “garbage in, garbage out”)",
      "Feature-ready datasets for modeling and forecasting",
      "Reproducible transformations (not manual Excel steps)",
      "Clear documentation of assumptions and preprocessing rules",
    ],
    useCases: [
      { title: "Messy scraped or semi-structured data", description: "Normalize inconsistent fields, fix parsing issues, and enforce schema consistency." },
      { title: "Machine learning dataset preparation", description: "Handle missing values, encoding, scaling, and train/test splitting safely." },
      { title: "Time-series cleanup", description: "Resample, handle gaps, align timestamps, and create reliable aggregates." },
      { title: "Feature engineering pipelines", description: "Create meaningful features and ensure they’re reproducible across environments." },
    ],
    process: [
      "Understand goals + downstream usage (analysis vs ML vs dashboard)",
      "Data audit (schema, missingness, duplicates, outliers, leakage)",
      "Define cleaning rules and transformations with clear assumptions",
      "Implement reproducible pipelines (scripts/notebooks/jobs)",
      "Validation checks (row counts, ranges, constraints, drift checks)",
      "Documentation + handover (so it’s maintainable)",
    ],
    deliverables: [
      "Clean dataset in your desired format (CSV/Parquet/DB tables)",
      "Reusable preprocessing pipeline (Python + config)",
      "Data quality checks and validation rules",
      "Documentation of transformations and assumptions",
      "Optional: feature set ready for modeling",
    ],
    featuredProjects: ["price-tracker", "car-price-prediction"],
    projectsHeading: "Featured Projects",
    cta: {
      heading: "Ready to talk?",
      body: "Email me your dataset context and what you’re trying to achieve. I’ll propose a cleaning and preprocessing plan that’s measurable and reproducible.",
      prepare: ["Data sample or schema", "Known issues (missing values, duplicates, outliers)", "Downstream usage (analysis, ML, dashboards)", "Preferred output format"],
    },
    inquirySubject: "Consultation Request - Data Preprocessing",
    inquiryBody:
      "Hi Yovan,\n\nI'd like to discuss a data preprocessing / data cleaning project.\n\nData type (tabular/text/time-series):\nCurrent issues (missing values, duplicates, outliers, inconsistent schema):\nTarget usage (analysis/ML/dashboard):\nData size + format (CSV/DB/etc):\n\nThanks!",
  },

  {
    title: "Deployment & APIs",
    slug: "deployment-apis",
    summary:
      "Package models and prototypes behind clean APIs and deploy them on devices or servers.",
    intro:
      "I turn models and prototypes into usable systems by packaging them behind clean APIs, building lightweight web interfaces, and deploying them on devices or servers with stable performance.",
    tags: ["FastAPI", "REST APIs", "Web UI", "Edge Deployment", "Real-time Systems"],
    icon: "HddNetwork",
    order: 8,
    heroCtaLabel: "Discuss a project",
    outcomes: [
      "Stable API endpoints for inference, reporting, and integrations",
      "Low-latency deployments on edge devices or servers",
      "Simple web interfaces for non-technical users",
      "Versioned models and configs so updates are controlled",
      "Clear documentation and handover for maintainability",
    ],
    useCases: [
      { title: "Model served as an API", description: "Expose prediction endpoints with clear schemas, validation, and documentation." },
      { title: "Edge inference deployment", description: "Run models locally on Raspberry Pi or similar devices with performance tuning." },
      { title: "Web UI for predictions", description: "Provide an upload form, live results, and visual outputs like bounding boxes." },
      { title: "Real-time integrations", description: "Connect ingestion and dashboards using websockets or SignalR style updates." },
    ],
    process: [
      "Clarify target environment and success metrics (latency, throughput, reliability)",
      "Define API contracts and integration requirements",
      "Package core logic into a clean service layer",
      "Implement endpoints, validation, and error handling",
      "Optimize performance (caching, batching, model warmup)",
      "Deliver deployment guide and runbook",
    ],
    deliverables: [
      "Deployed service (FastAPI or suitable stack) with documented endpoints",
      "Optional lightweight web UI for usage and demonstration",
      "Versioned model files and configuration strategy",
      "Deployment guide (local, edge, or server)",
      "Basic monitoring/logging setup guidance",
    ],
    featuredProjects: ["vialvision", "car-price-prediction", "volto"],
    projectsHeading: "Featured Projects",
    cta: {
      heading: "Ready to talk?",
      body: "Email me what you want to deploy and where it should run. I will suggest a clean architecture and a practical deployment plan.",
      prepare: ["What you are deploying (model, app, pipeline)", "Target environment (Pi, server, cloud)", "Expected usage volume and latency needs", "Integration needs (web app, dashboard, internal systems)"],
    },
    inquirySubject: "Consultation Request - Deployment & APIs",
    inquiryBody:
      "Hi Yovan,\n\nI'd like to discuss deployment and API integration for a project.\n\nWhat are we deploying (model/app/service):\nTarget environment (Raspberry Pi/server/cloud):\nExpected traffic/usage:\nIntegration needs (web app, dashboard, mobile, internal systems):\n\nThanks!",
  },

  {
    title: "Digital Transformation",
    slug: "digital-transformation",
    summary:
      "Modernize manual, fragmented processes into integrated digital systems.",
    intro:
      "I help organizations modernize manual or fragmented processes into integrated digital systems. The focus is practical transformation that improves visibility, efficiency, and decision making.",
    tags: ["Process Digitization", "Operational Systems", "Real-time Dashboards", "Data-driven Decisions", "Automation"],
    icon: "LightningCharge",
    order: 9,
    heroCtaLabel: "Discuss a transformation",
    outcomes: [
      "Reduced manual work and duplicated processes",
      "Centralized and reliable operational data",
      "Real-time visibility into performance and bottlenecks",
      "Faster decision making backed by data",
      "Systems that scale with business growth",
    ],
    useCases: [
      { title: "Production and operations digitization", description: "Replace manual tracking with real-time systems for productivity and traceability." },
      { title: "Inventory and asset management", description: "Digitize stock, usage, and movement to improve accuracy and planning." },
      { title: "Energy and resource monitoring", description: "Track usage, cost, and anomalies to optimize operations." },
      { title: "Cross-team dashboards", description: "Give managers and operators a shared, real-time view of performance." },
    ],
    process: [
      "Understand current workflows and pain points",
      "Identify high-impact areas for digitization",
      "Design system architecture and data flows",
      "Build and deploy incrementally",
      "Validate with real users and iterate",
      "Document and support adoption",
    ],
    deliverables: [
      "Custom-built operational system or dashboard",
      "Integrated database and APIs",
      "Role-based access and workflows",
      "Deployment and maintenance guidance",
      "Clear documentation for teams",
    ],
    featuredProjects: ["prodigy", "volto", "sparesync"],
    projectsHeading: "Featured Projects",
    cta: {
      heading: "Ready to modernize?",
      body: "Email me your current workflow and challenges. I will help you identify a practical, step-by-step transformation plan.",
      prepare: ["Current process or system description", "Main pain points and inefficiencies", "Teams involved", "Target outcomes"],
    },
    inquirySubject: "Consultation Request - Digital Transformation",
    inquiryBody:
      "Hi Yovan,\n\nI'd like to discuss a digital transformation initiative.\n\nCurrent process or pain points:\nIndustry / business context:\nTeams involved:\nExisting systems (if any):\nGoals (efficiency, visibility, automation):\n\nThanks!",
  },
];
