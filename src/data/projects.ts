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
    title: "SpareSync - Inventory System",
    slug: "sparesync-inventory-system",
    description: "Developed a web-based inventory system for small businesses to manage stock and orders efficiently.",
    tags: ["Software Development", "Inventory", "UI/UX"],
    icon: "BoxSeam",
    image: "/images/projects/zaiko.png",
  },
  {
    title: "E-Commerce Price Tracker",
    slug: "price-tracker",
    description: "Automated product price scraping from online stores for real-time competitive analysis.",
    tags: ["Web Scraping", "Data Collection", "Automation"],
    icon: "Database",
    image: "/images/projects/price-tracker.jpg",
  },
  {
    title: "Trashr - Smart Trash Bin",
    slug: "trashr-smart-trash-bin",
    description: "Built an IoT-based waste management system with fill-level sensors and cloud data logging.",
    tags: ["IoT", "Hardware Integration"],
    icon: "Trash",
    image: "/images/projects/trasher.jpg",
  },
  {
    title: "Energy Monitoring System",
    slug: "energy-monitoring",
    description: "Implemented a real-time electricity usage monitoring dashboard with forecasting and anomaly detection.",
    tags: ["IoT", "Machine Learning", "Dashboard"],
    icon: "HddNetwork",
    image: "/images/projects/energy-monitoring.png",
  },
  {
    title: "Used Car Price Prediction",
    slug: "car-price-prediction",
    description: "Deployed a machine learning model via REST API to predict car prices based on features.",
    tags: ["ML Model", "API", "Web App"],
    icon: "Cpu",
    image: "/images/projects/car-price.jpg",
  },
];
