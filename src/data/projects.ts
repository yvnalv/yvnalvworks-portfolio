export interface Project {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  icon: string; // use a string instead of JSX
  image: string;
}

export const projects: Project[] = [
  {
    title: "VialVision",
    slug: "vialvision",
    description: "An edge-AI computer vision system using YOLO on Raspberry Pi to detect and classify vial conditions.",
    tags: ["Computer Vision", "AI", "Raspberry Pi"],
    icon: "Eye",
    image: "/images/projects/vialvision/cover.png",
  },
  {
    title: "Genome Visualization",
    slug: "genome-visualization",
    description: "Built a reproducible Python pipeline to generate publication-quality comparative genome figures.",
    tags: ["Bioinformatics", "Data Visualization"],
    icon: "Diagram3",
    image: "/images/projects/genome/cover.png",
  },
  {
    title: "Volto - Energy Monitoring",
    slug: "volto",
    description: "Implemented a real-time electricity usage monitoring dashboard with forecasting and anomaly detection.",
    tags: ["IoT", "Machine Learning", "Web App"],
    icon: "LightningCharge",
    image: "/images/projects/volto/cover.png",
  },
  {
    title: "Used Car Price Prediction",
    slug: "car-price-prediction",
    description: "Deployed a machine learning model via REST API to predict car prices based on features.",
    tags: ["ML Model", "API", "Web App"],
    icon: "Cpu",
    image: "/images/projects/carpriceprediction/cover.png",
  },
  {
    title: "E-Commerce Price Tracker",
    slug: "price-tracker",
    description: "Automated product price scraping from online stores for real-time competitive analysis.",
    tags: ["Web Scraping", "Data Collection", "Automation"],
    icon: "Database",
    image: "/images/projects/pricetracker/cover.png",
  },
  {
    title: "Prodigy - Production System",
    slug: "prodigy",
    description: "Developed a full-scale production monitoring system to improve decision-making on the shop floor.",
    tags: ["Web App", "Real-time System", "Digital Transformation"],
    icon: "HddNetwork",
    image: "/images/projects/prodigy/cover.png",
  },
  {
    title: "SpareSync - Inventory Management",
    slug: "sparesync",
    description: "Developed a web-based inventory system for small businesses to manage stock and orders efficiently.",
    tags: ["Web App", "Machine Learning", "Digital Transformation"],
    icon: "BoxSeam",
    image: "/images/projects/sparesync/cover.png",
  },
  {
    title: "Trashr - Smart Trash Bin",
    slug: "trashr",
    description: "Built an IoT-based waste management system with fill-level sensors and cloud data logging.",
    tags: ["IoT", "Hardware Integration"],
    icon: "Trash",
    image: "/images/projects/trashr/cover.png",
  },
];
