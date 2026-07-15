import { richText, para, bullets, numbers } from "./lexical";

/**
 * The original hard-coded project pages, expressed as CMS data.
 * Slugs match the previous URLs exactly — do not change them.
 *
 * Screenshots that no longer exist on disk are listed anyway; the seed skips
 * missing files and drops a showcase that ends up empty.
 */

type Section =
  | { blockType: "prose"; heading?: string; body: ReturnType<typeof richText> }
  | {
      blockType: "bulletList";
      heading?: string;
      style?: "bulleted" | "numbered";
      items: { lead?: string; text: string }[];
    }
  | { blockType: "callout"; heading?: string; body: ReturnType<typeof richText> }
  | { blockType: "diagram"; heading?: string; content: string }
  | { blockType: "showcase"; heading?: string; images: string[]; note?: string };

type ProjectSeed = {
  title: string;
  cardTitle: string;
  slug: string;
  description: string;
  tags: string[];
  icon: string;
  order: number;
  cover: string;
  sections: Section[];
};

export const projectSeed: ProjectSeed[] = [
  {
    title: "VialVision : Edge-AI Computer Vision",
    cardTitle: "VialVision",
    slug: "vialvision",
    description:
      "An edge-AI computer vision system using YOLO on Raspberry Pi to detect and classify vial conditions.",
    tags: ["Computer Vision", "YOLO", "Edge AI", "Raspberry Pi", "FastAPI"],
    icon: "Eye",
    order: 1,
    cover: "/images/projects/vialvision/cover.png",
    sections: [
      {
        blockType: "prose",
        heading: "Background",
        body: richText(
          para(
            "Manual inspection of test tubes and vials in laboratories and small-scale manufacturing environments is often slow, subjective, and difficult to scale. Cloud-based vision solutions introduce latency, infrastructure cost, and dependency on network availability.",
          ),
          para(
            "VialVision is an ongoing project exploring whether a low-cost edge device—Raspberry Pi—can reliably run deep learning–based computer vision to detect, classify, and measure test tube outputs fully on-device.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "The Problems",
        items: [
          { text: "Manual inspection lacks consistency and traceability" },
          { text: "Cloud inference adds latency and infrastructure complexity" },
          { text: "Edge devices have limited CPU, memory, and thermal headroom" },
          { text: "Camera pipelines introduce color and white-balance inconsistencies" },
          { text: "A usable system requires both UI and API, not just a trained model" },
        ],
      },
      {
        blockType: "prose",
        heading: "Our Approach",
        body: richText(
          para(
            "VialVision is designed as an end-to-end edge AI system rather than a standalone model. The solution combines optimized YOLO inference, a FastAPI backend, and a lightweight web interface to support both image upload prediction and future live streaming.",
          ),
        ),
      },
      {
        blockType: "callout",
        heading: "Key Design Principles",
        body: richText(
          bullets([
            "Fully on-device inference (no cloud dependency)",
            "Modular architecture (model, API, UI decoupled)",
            "Low-latency and resource-aware design for Raspberry Pi",
            "API-first approach for future system integration",
          ]),
        ),
      },
      {
        blockType: "diagram",
        heading: "Architecture",
        content: `Camera / Image Upload
        │
        ▼
Raspberry Pi (Edge)
- YOLO Inference
- Pre/Post Processing
        │
        ▼
FastAPI Backend
- REST API (/predict)
- Future WebSocket Stream
        │
        ▼
Web Interface
- Image Upload
- Visualized Detections`,
      },
      {
        blockType: "prose",
        body: richText(
          para(
            "The architecture cleanly separates hardware interaction, inference logic, API exposure, and UI rendering, enabling rapid experimentation without coupling changes across layers.",
          ),
        ),
      },
      {
        blockType: "showcase",
        heading: "Project Showcase",
        images: [
          "/images/projects/vialvision/cover.png",
          "/images/projects/vialvision/upload.png",
          "/images/projects/vialvision/detection.png",
          "/images/projects/vialvision/streaming.png",
        ],
        note: "Edge inference results showing bounding boxes, labels, and confidence scores.",
      },
      {
        blockType: "prose",
        heading: "Results (Ongoing)",
        body: richText(
          para(
            "VialVision has reached a working end-to-end prototype. Image upload prediction produces annotated outputs, and the FastAPI service runs reliably on Raspberry Pi. Current work focuses on performance optimization, camera color stability, and preparing the system for live stream inference.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "Impact",
        items: [
          { text: "Validates feasibility of edge-AI inspection on low-cost hardware" },
          { text: "Provides a reusable blueprint for future CV-based inspection systems" },
          { text: "Reduces reliance on manual inspection and subjective judgment" },
          {
            text: "Creates a strong foundation for scaling into production or research deployments",
          },
        ],
      },
    ],
  },

  {
    title: "Genome Visualization",
    cardTitle: "Genome Visualization",
    slug: "genome-visualization",
    description:
      "Built a reproducible Python pipeline to generate publication-quality comparative genome figures.",
    tags: ["Bioinformatics", "Data Visualization"],
    icon: "Diagram3",
    order: 2,
    cover: "/images/projects/genome/cover.png",
    sections: [
      {
        blockType: "prose",
        heading: "Background",
        body: richText(
          para(
            "A research client approached me with a specific request: “Recreate this comparative genome figure from our raw Fasta and GenBank (.gbk) files.” The reference image showed multiple genome tracks with gene arrows and synteny ribbons connecting homologous regions. I had experience with data visualization, but genome visualization, working with .gbk, annotations, and synteny was a new territory.",
          ),
          para(
            "I came in as a beginner to genome visualization. To bridge the gap, I studied annotation standards and file formats, experimented with multiple alignment outputs, and tuned figure layouts (tracks, arrows, ribbons, labels, and scale bars) to reach a clean, client-ready result. It broadened my horizon and revealed real demand for specialized, reproducible genomics visuals.",
          ),
          para(
            "Note: Any images used during development were client-provided references for layout parity and are not the project output.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "The Problems",
        items: [
          {
            text: "Transform raw FASTA / GenBank (.gbk) into a publication-quality comparative genome figure",
          },
          {
            text: "Extract correct genomic features (CDS, tRNA, rRNA) and their orientations for gene arrows",
          },
          {
            text: "Compute reliable synteny blocks from alignment outputs and connect homologous regions cleanly",
          },
          {
            text: "Match the client’s target style (track spacing, arrow design, colors, ribbon opacity, labels, and scale bars)",
          },
          { text: "Keep the workflow reproducible, modular, and extendable to new genomes" },
        ],
      },
      {
        blockType: "prose",
        heading: "Our Approach",
        body: richText(
          para(
            "I built an end-to-end pipeline that goes from raw assemblies and GenBank files to a client-ready comparative genome figure. When only FASTA was available, I performed structural and functional annotation first, then generated synteny blocks via alignments, parsed features and coordinates programmatically, and rendered the final plot with a consistent styling system.",
          ),
        ),
      },
      {
        blockType: "callout",
        heading: "End-to-end workflow",
        body: richText(
          numbers([
            "Receive data",
            "Quality checks",
            "Structural & functional annotation (if only FASTA is provided)",
            "Similarity search and reference curation",
            "Pairwise/multi-genome alignment for synteny",
            "Parsing and integration",
            "Visualization",
          ]),
        ),
      },
      {
        blockType: "diagram",
        heading: "Architecture",
        content: `Input Data
- FASTA (genome assemblies)
- GenBank (.gbk) (annotations)

Pipeline
1) Quality checks
2) (Optional) Annotation: Prokka
3) Similarity search / alignments: BLAST+ / MUMmer
4) Parsing & integration: Biopython
5) Visualization: pyGenomeViz

Outputs
- High-resolution figures (PNG / SVG / PDF)
- Summary tables (gene counts, genome sizes, alignment coverage)`,
      },
      {
        blockType: "prose",
        body: richText(
          para(
            "The workflow was designed to be reproducible and modular: each stage can be rerun independently, parameters are centralized, and adding a new genome only requires adding the input files and updating the configuration.",
          ),
        ),
      },
      {
        blockType: "showcase",
        heading: "Project Showcase",
        images: ["/images/projects/genome/genomeviz.png"],
        note: "Swipe to preview multi-genome tracks, gene arrows, synteny ribbons, and export-ready layouts.",
      },
      {
        blockType: "bulletList",
        heading: "Methodology & Key Features",
        items: [
          { lead: "Input:", text: "Raw genome assemblies (FASTA) and GenBank (.gbk) files" },
          {
            lead: "Goal:",
            text: "Publication-quality comparative plot replicating the client’s layout and labeling style",
          },
          { lead: "Constraints:", text: "Reproducible, modular, and easy to extend to new genomes" },
          { lead: "Annotation:", text: "Prokka (when only FASTA was provided)" },
          { lead: "Alignments:", text: "BLAST+ / MUMmer for similarity search and synteny blocks" },
          { lead: "Parsing:", text: "Biopython for features, coordinates, and metadata extraction" },
          {
            lead: "Visualization:",
            text: "pyGenomeViz for multi-track genome plots with synteny ribbons",
          },
          { lead: "Export:", text: "High-resolution PNG/SVG/PDF for publication and reporting" },
        ],
      },
      {
        blockType: "bulletList",
        heading: "Challenges",
        items: [
          {
            lead: "Domain onboarding:",
            text: "Understanding FASTA/GBK/GFF formats, feature types (CDS, tRNA, rRNA), and annotation conventions.",
          },
          {
            lead: "Toolchain choice:",
            text: "Selecting a pipeline that could go from raw assemblies to annotated, plottable genomes and robust synteny blocks.",
          },
          {
            lead: "Visual parity:",
            text: "Matching track spacing, gene arrow styling, colors, ribbon opacity, labels, and scale bars while keeping the code reusable.",
          },
        ],
      },
      {
        blockType: "prose",
        heading: "Results",
        body: richText(
          para(
            "I delivered a client-ready, publication-quality comparative genome figure that matched the target layout and labeling style, supported by a reproducible and modular workflow. The output figures were exportable in high-resolution formats for research reporting and publication use.",
          ),
        ),
      },
      {
        blockType: "callout",
        heading: "Deliverables",
        body: richText(
          bullets([
            "High-resolution figures (PNG / SVG / PDF)",
            "Summary tables (gene counts, genome sizes, alignment coverage)",
            "Reusable end-to-end pipeline ready to extend to additional genomes",
          ]),
        ),
      },
      {
        blockType: "prose",
        heading: "Impact",
        body: richText(
          para(
            "This project broadened my horizon beyond “generic” data visualization into a niche with real demand: genome and comparative genomics visualization. I now see opportunities to support research teams, biotech startups, and labs that need publication-quality figures or automated pipelines for genomic data.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        items: [
          { text: "Turned complex genomic data into clear, interpretable visuals" },
          { text: "Enabled reproducible figure generation with consistent styling" },
          { text: "Created a modular workflow that scales to new genomes with minimal effort" },
          {
            text: "Established a foundation for future genomics visualization services and pipelines",
          },
        ],
      },
    ],
  },

  {
    title: "Volto : Real-time Energy Monitoring",
    cardTitle: "Volto - Energy Monitoring",
    slug: "volto",
    description:
      "Implemented a real-time electricity usage monitoring dashboard with forecasting and anomaly detection.",
    tags: ["Machine Learning", "IoT", "Dashboard"],
    icon: "LightningCharge",
    order: 3,
    cover: "/images/projects/volto/cover.png",
    sections: [
      {
        blockType: "prose",
        heading: "Background",
        body: richText(
          para(
            "Industrial facilities often lack visibility into real-time electricity consumption. This results in higher operational costs, unexpected power surges, and difficulty identifying inefficiencies. Volto was designed to empower energy-conscious businesses with live monitoring, predictive insights, and actionable alerts.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "The Problems",
        items: [
          { text: "No centralized dashboard for energy usage across devices" },
          { text: "Lack of forecasting to predict peak hours or abnormal usage" },
          { text: "Manual meter readings prone to delays and errors" },
          { text: "Limited data access for different teams (engineers, managers, QA)" },
        ],
      },
      {
        blockType: "prose",
        heading: "Our Approach",
        body: richText(
          para(
            "Volto was architected as a modular system using .NET (ASP.NET, SignalR), SQL Server, and modern frontend frameworks. We implemented secure APIs for data ingestion, a real-time WebSocket-based chart dashboard, and role-based access control tailored to different user personas.",
          ),
        ),
      },
      {
        blockType: "showcase",
        heading: "Project Showcase",
        images: [
          "/images/projects/volto/dashboard.png",
          "/images/projects/volto/devices.png",
        ],
        note: "Swipe to preview Volto’s real-time dashboard and forecasting features.",
      },
      {
        blockType: "bulletList",
        heading: "Methodology & Key Features",
        items: [
          { text: "ESP32 devices send voltage, current, power factor data over MQTT" },
          { text: "Backend API ingests and stores data securely with JWT authentication" },
          { text: "Real-time dashboards using SignalR and responsive chart updates" },
          { text: "Forecasting using ML models to predict kWh and cost trends" },
          { text: "Anomaly detection to catch unusual power spikes automatically" },
          { text: "Role-based UI: admins, QA, engineers, and guests" },
        ],
      },
      {
        blockType: "prose",
        heading: "Results",
        body: richText(
          para(
            "After deploying Volto, our industrial client was able to cut electricity costs by over 25% in the first quarter alone. Engineering teams detected faulty equipment early, and management gained real-time visibility into energy use patterns.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "Benefits",
        items: [
          { text: "Reduce energy costs and carbon footprint" },
          { text: "Enable data-driven maintenance schedules" },
          { text: "Prevent production disruptions from overloads" },
          { text: "Empower teams with live, historical, and predictive insights" },
        ],
      },
    ],
  },

  {
    title: "Used Car Price Prediction – ML API Deployment",
    cardTitle: "Used Car Price Prediction",
    slug: "car-price-prediction",
    description:
      "Deployed a machine learning model via REST API to predict car prices based on features.",
    tags: ["Machine Learning", "Data Scraping", "API Deployment"],
    icon: "Cpu",
    order: 4,
    cover: "/images/projects/carpriceprediction/cover.png",
    sections: [
      {
        blockType: "prose",
        heading: "Background",
        body: richText(
          para(
            "In the second-hand car market, determining a fair market price is crucial for both sellers and buyers. This project aims to leverage machine learning to predict used car prices based on various attributes such as brand, mileage, transmission, fuel type, and more.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "The Problems",
        items: [
          { text: "Manual price estimation is inconsistent and subjective" },
          { text: "High price variability across similar car listings" },
          { text: "Lack of structured pricing tools for individual sellers" },
        ],
      },
      {
        blockType: "prose",
        heading: "Our Approach",
        body: richText(
          para(
            "We collected historical car listings using web scraping from a popular Indonesian used car e-commerce website. After performing exploratory data analysis and preprocessing, we trained a regression model to learn from relevant features. The trained model was deployed via a RESTful API using FastAPI, enabling easy access to the prediction service.",
          ),
        ),
      },
      {
        blockType: "showcase",
        heading: "Project Showcase",
        images: [
          "/images/projects/car-price/eda.png",
          "/images/projects/car-price/preprocessing.png",
          "/images/projects/car-price/model.png",
          "/images/projects/car-price/api.png",
          "/images/projects/car-price/frontend.png",
        ],
        note: "Explore the full ML workflow from data collection to API deployment.",
      },
      {
        blockType: "bulletList",
        heading: "Methodology & Key Features",
        items: [
          { text: "Python-based web scraping using BeautifulSoup and Selenium" },
          { text: "EDA and feature engineering with Pandas, Seaborn, and Scikit-learn" },
          { text: "Model selection and evaluation using MAE and RMSE metrics" },
          { text: "Deployment via API" },
          { text: "JSON-based API response for easy frontend integration" },
          { text: "Integrated with a simple UI form to test predictions" },
        ],
      },
      {
        blockType: "prose",
        heading: "Results",
        body: richText(
          para(
            "The deployed model achieved an MAE of less than IDR 5 million and provided consistent price estimates across various car brands and conditions. The API was used by internal users to evaluate pricing scenarios quickly.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "Benefits",
        items: [
          { text: "Fast, automated price estimation" },
          { text: "Improved buyer-seller transparency" },
          { text: "Reusable API for future frontend or mobile apps" },
          { text: "Scalable backend ready for marketplace integration" },
        ],
      },
    ],
  },

  {
    title: "E-Commerce Price Tracker – Real-Time Scraper & Alert System",
    cardTitle: "E-Commerce Price Tracker",
    slug: "price-tracker",
    description:
      "Automated product price scraping from online stores for real-time competitive analysis.",
    tags: ["Web Scraping", "Automation", "Competitive Intelligence"],
    icon: "Database",
    order: 5,
    cover: "/images/projects/pricetracker/cover.png",
    sections: [
      {
        blockType: "prose",
        heading: "Background",
        body: richText(
          para(
            "With e-commerce becoming highly competitive, sellers and marketing teams need tools to monitor competitor pricing and optimize their own strategies. This system helps automate product price tracking across multiple online stores in real-time.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "The Problems",
        items: [
          { text: "Manual competitor research is time-consuming" },
          { text: "No centralized dashboard to view historical price trends" },
          { text: "Lack of price alerts for sudden changes or deals" },
        ],
      },
      {
        blockType: "prose",
        heading: "Our Approach",
        body: richText(
          para(
            "We created a web scraping engine that automatically pulls price, stock, and discount data from competitor sites. Data is stored and analyzed over time to detect pricing patterns. Alerts are sent when significant changes occur, empowering businesses to make real-time pricing decisions.",
          ),
        ),
      },
      {
        blockType: "showcase",
        heading: "Project Showcase",
        images: [
          "/images/projects/price-tracker/dashboard.png",
          "/images/projects/price-tracker/scraper-logic.png",
          "/images/projects/price-tracker/email-alert.png",
          "/images/projects/price-tracker/history.png",
          "/images/projects/price-tracker/competitor-compare.png",
        ],
        note: "Walkthrough of data scraping, alerting, and dashboard modules.",
      },
      {
        blockType: "bulletList",
        heading: "Methodology & Key Features",
        items: [
          { text: "Scraper built using Python, Requests, and BeautifulSoup" },
          { text: "Headless browser" },
          { text: "Automated schedulers with cron and background workers" },
          { text: "Price change alert system via email" },
          { text: "Interactive dashboard with product trend history" },
          { text: "Price comparison across marketplaces" },
        ],
      },
      {
        blockType: "prose",
        heading: "Results",
        body: richText(
          para(
            "Users gained visibility into how competitors were adjusting prices in real-time. Businesses using this tool optimized their promotions more effectively and gained a data-backed advantage in flash sales and discount seasons.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "Benefits",
        items: [
          { text: "Up-to-date insights into competitor pricing strategies" },
          { text: "Immediate alerts reduce decision latency" },
          { text: "Improved pricing optimization for maximum revenue" },
          { text: "Fully automated, no manual input required" },
        ],
      },
    ],
  },

  {
    title: "Prodigy : Production Monitoring System",
    cardTitle: "Prodigy - Production System",
    slug: "prodigy",
    description:
      "Developed a full-scale production monitoring system to improve decision-making on the shop floor.",
    tags: ["Manufacturing", "Real-time System", "Dashboard", "Traceability"],
    icon: "HddNetwork",
    order: 6,
    cover: "/images/projects/prodigy/cover.png",
    sections: [
      {
        blockType: "prose",
        heading: "Background",
        body: richText(
          para(
            "Production lines often rely on fragmented tools, manual logs, spreadsheets, and isolated systems, that make it hard to see what’s happening on the shop floor in real time. This creates gaps in traceability, delays issue detection, and limits data-driven decision-making for supervisors and managers.",
          ),
          para(
            "Prodigy was built as a full-scale Production Monitoring System to improve traceability, productivity visibility, and operational control by connecting real-time data capture on the line with web dashboards and API-driven integrations.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "The Problems",
        items: [
          {
            text: "Limited real-time visibility into productivity (cycle time, output, downtime, headcount)",
          },
          {
            text: "Traceability gaps: difficult to track operators, products, and process history end-to-end",
          },
          {
            text: "Manual recording increases delays and errors, slowing down response on the shop floor",
          },
          { text: "Disconnected systems prevent consistent reporting and actionable insights" },
          {
            text: "Model change events disrupt flow and require fast, controlled updates on the line",
          },
        ],
      },
      {
        blockType: "prose",
        heading: "Our Approach",
        body: richText(
          para(
            "I designed Prodigy as an integrated ecosystem: desktop applications for real-time floor data capture, a web dashboard for management visibility, and robust APIs to unify communication between components. The system focuses on fast operator workflows, reliable data capture, and clear dashboards that translate shop floor events into actionable KPIs.",
          ),
        ),
      },
      {
        blockType: "callout",
        heading: "Key Contributions",
        body: richText(
          bullets([
            "Developed desktop applications for real-time data collection on the production floor",
            "Built web-based dashboards to deliver actionable productivity and performance insights",
            "Created robust API integrations to ensure smooth communication across systems and platforms",
          ]),
        ),
      },
      {
        blockType: "diagram",
        heading: "Architecture",
        content: `Shop Floor (Operators / Stations)
            │
            ▼
Desktop Data Capture Apps
(barcode scans, cycle time, downtime, model change)
            │
            ▼
API Integration Layer
(validation, business rules, logging)
            │
            ▼
Central Database
(production plans, transactions, traceability records)
            │
            ▼
Web Dashboards
(real-time KPIs, productivity trends, supervisor views)
            │
            ▼
Production Display Monitoring
(live indicators for floor performance tracking)`,
      },
      {
        blockType: "prose",
        body: richText(
          para(
            "The system separates data capture, API logic, storage, and presentation so each part can evolve independently. This design keeps the shop-floor workflow fast while maintaining reliable data consistency for reporting and traceability.",
          ),
        ),
      },
      {
        blockType: "showcase",
        heading: "Project Showcase",
        images: [
          "/images/projects/prodigy/prodigy-home.png",
          "/images/projects/prodigy/prodigy-plan.png",
        ],
        note: "Swipe to preview production dashboards, plan tracking, barcode workflows, and traceability views.",
      },
      {
        blockType: "bulletList",
        heading: "Methodology & Key Features",
        items: [
          {
            lead: "Production Plan Management",
            text: "– Schedule and track daily production targets",
          },
          {
            lead: "Productivity Data Capture",
            text: "– Monitor cycle time, headcount, line capacity, and downtime",
          },
          {
            lead: "Model Change Functionality",
            text: "– Quickly update product models with minimal disruption",
          },
          {
            lead: "Barcode Scanning System",
            text: "– Operator identification, product tracking, and activity logging",
          },
          {
            lead: "Traceability System",
            text: "– Track components and processes for product quality and compliance",
          },
          {
            lead: "Interactive Dashboards",
            text: "– Real-time productivity insights for supervisors and managers",
          },
          {
            lead: "Production Display Monitoring",
            text: "– Visual indicators on the shop floor for live performance tracking",
          },
        ],
      },
      {
        blockType: "prose",
        heading: "Results",
        body: richText(
          para(
            "Prodigy improved visibility and control on the production line by centralizing plan tracking, real-time data capture, and traceability records into one system. Supervisors gained faster insight into performance issues, while management could make data-driven decisions using consistent KPIs and real-time dashboards.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "Impact",
        items: [
          { text: "Improved traceability by linking operators, products, and process history end-to-end" },
          { text: "Reduced manual recording and improved accuracy of shop-floor events and KPIs" },
          { text: "Enabled real-time monitoring and faster response to downtime and performance drops" },
          {
            text: "Delivered actionable dashboards for supervisors and managers to drive productivity improvements",
          },
          { text: "Created a scalable foundation for future integrations across production lines and systems" },
        ],
      },
    ],
  },

  {
    title: "SpareSync : Inventory Management",
    cardTitle: "SpareSync - Inventory Management",
    slug: "sparesync",
    description:
      "Developed a web-based inventory system for small businesses to manage stock and orders efficiently.",
    tags: ["Software Development", "Inventory", "UI/UX"],
    icon: "BoxSeam",
    order: 7,
    cover: "/images/projects/sparesync/cover.png",
    sections: [
      {
        blockType: "prose",
        heading: "Background",
        body: richText(
          para(
            "Inventory management is a persistent challenge for small and medium enterprises (SMEs). Manual record-keeping or fragmented spreadsheets often lead to mismanagement of stock, delays in fulfillment, and revenue loss. SpareSync was built to offer our client a scalable, user-friendly inventory system tailored to their unique operational needs.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "The Problems",
        items: [
          { text: "Lack of real-time stock visibility" },
          { text: "Manual errors in order tracking and inventory logs" },
          { text: "No integration between sales, purchases, and stock movement" },
          { text: "Inability to generate quick reports for business decisions" },
        ],
      },
      {
        blockType: "prose",
        heading: "Our Approach",
        body: richText(
          para(
            "We collaborated directly with client team to understand daily workflows, pain points, and technology familiarity. Instead of forcing enterprise-grade systems, we focused on intuitive, web-based solutions with role-based access and responsive design.",
          ),
        ),
      },
      {
        blockType: "showcase",
        heading: "Project Showcase",
        images: [
          "/images/projects/sparesync/sign-in.png",
          "/images/projects/sparesync/dashboard.png",
          "/images/projects/sparesync/transaction.png",
          "/images/projects/sparesync/traceability.png",
          "/images/projects/sparesync/report.png",
        ],
        note: "Toggle to explore key features of the SpareSync inventory dashboard.",
      },
      {
        blockType: "bulletList",
        heading: "Methodology & Key Features",
        items: [
          { text: "Fully responsive dashboard using C# and ASP.Net" },
          { text: "Relational database schema to track stock, suppliers, customers, and transactions" },
          { text: "Role-based authentication and secure admin access" },
          { text: "Provides insights on usage trends, stock turnover, and demand forecasting." },
          { text: "Stock alerts and low-inventory notifications" },
          { text: "Exportable reports and transaction logs" },
        ],
      },
      {
        blockType: "prose",
        heading: "Results",
        body: richText(
          para(
            "After implementation, our client reported over 40% reduction in stock discrepancies and were able to fulfill orders 30% faster. Business owners also gained clarity over sales trends and were empowered to make data-driven restocking decisions.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "Benefits",
        items: [
          { text: "Save 80% from the manual transaction time & eliminate paper usage." },
          { text: "Real-time stock level monitoring" },
          { text: "Reduced overstock and stockouts" },
          { text: "Faster transaction processing" },
        ],
      },
    ],
  },

  {
    title: "Trashr – Smart Trash Bin [Prototype]",
    cardTitle: "Trashr - Smart Trash Bin",
    slug: "trashr",
    description:
      "Built an IoT-based waste management system with fill-level sensors and cloud data logging.",
    tags: ["IoT", "Embedded Systems", "Real-time Monitoring", "Web Dashboard"],
    icon: "Trash",
    order: 8,
    cover: "/images/projects/trashr/cover.png",
    sections: [
      {
        blockType: "prose",
        heading: "Background",
        body: richText(
          para(
            "Waste management in public and corporate facilities often suffers from delayed collection and inefficient monitoring. Trashr was created to provide a smart bin solution using IoT sensors and cloud connectivity for proactive waste tracking and automation.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "The Problems",
        items: [
          { text: "Bins overflow without being noticed" },
          { text: "No visibility of fill levels or collection history" },
          { text: "Unhygienic manual operation of trash lids" },
        ],
      },
      {
        blockType: "prose",
        heading: "Our Approach",
        body: richText(
          para(
            "We combined microcontrollers, ultrasonic sensors, and WiFi modules to detect bin fill-level and environment. The system streams data in real time to a custom-built web dashboard, with automatic alerts and lid actuation using ultrasonic sensors.",
          ),
        ),
      },
      {
        blockType: "showcase",
        heading: "Project Showcase",
        images: ["/images/projects/trashr/display.png"],
        note: "Navigate through Trashr smart trash monitoring interface and embedded control.",
      },
      {
        blockType: "bulletList",
        heading: "Methodology & Key Features",
        items: [
          { text: "ESP32-based microcontroller with ultrasonic fill sensor" },
          { text: "Ultrasonic-based touchless lid opening mechanism" },
          { text: "Real-time web dashboard built with WebSocket/SignalR" },
          { text: "Cloud-hosted data logging for historical analysis" },
          { text: "Email/notification alert when fill-level exceeds threshold" },
          { text: "Remote lid control and device monitoring" },
        ],
      },
      {
        blockType: "prose",
        heading: "Results",
        body: richText(
          para(
            "Trashr is estimated to reduce unnecessary trash collection trips by 40%, and improve facility hygiene by eliminating lid contact entirely.",
          ),
        ),
      },
      {
        blockType: "bulletList",
        heading: "Benefits",
        items: [
          { text: "Real-time fill status monitoring" },
          { text: "Contactless and hygienic trash bin operation" },
          { text: "Data-driven waste collection planning" },
          { text: "Improved public cleanliness and operational efficiency" },
        ],
      },
    ],
  },
];
