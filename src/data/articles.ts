export interface Article {
  title: string;
  slug: string;
  image: string;
  description: string;
  tags: string[];
}

export const articles: Article[] = [
  {
    title: "Optimizing Inventory Forecasting with Time Series Models",
    slug: "inventory-forecasting",
    image: "/images/inventory-forecasting.png",
    description:
      "How we helped an SME improve their inventory strategy using Prophet and data-driven insights.",
    tags: ["Forecasting", "Data Science", "Retail"],
  },
  {
    title: "Building a Used Car Price Prediction System",
    slug: "used-car-price-prediction",
    image: "/images/used-car.jpg",
    description:
      "A regression-based machine learning model with a user-facing interface to estimate used car values.",
    tags: ["Machine Learning", "Regression", "Web App"],
  },
  {
    title: "Energy Monitoring for Industrial Efficiency",
    slug: "energy-monitoring-system",
    image: "/images/energy-monitoring.jpg",
    description:
      "Real-time IoT-based monitoring and forecasting platform to reduce energy consumption and detect anomalies.",
    tags: ["IoT", "Energy", "Forecasting"],
  },
];
