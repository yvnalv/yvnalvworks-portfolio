import { richText, para, bullets, numbers, heading } from "./lexical";

/**
 * The original articles as CMS data. Slugs match the previous URLs.
 *
 * Note: only `inventory-forecasting` ever had a real page — the other two were
 * listed but had no body, so their "Read More" links 404'd. They are seeded as
 * drafts (invisible to the public, no broken links) with a starter paragraph,
 * ready to be written in /admin.
 */

type ArticleSeed = {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  cover: string;
  status: "draft" | "published";
  content: ReturnType<typeof richText>;
};

export const articleSeed: ArticleSeed[] = [
  {
    title: "Optimizing Inventory Forecasting with Time Series Models",
    slug: "inventory-forecasting",
    description:
      "How we helped an SME improve their inventory strategy using Prophet and data-driven insights.",
    tags: ["Forecasting", "Data Science", "Retail"],
    cover: "/images/inventory-forecasting.png",
    status: "published",
    content: richText(
      heading("Background"),
      para(
        "Inventory planning is a recurring challenge for small and medium-sized enterprises (SMEs). Too much stock increases holding costs and cash lockup, while too little stock leads to missed sales and operational disruption.",
      ),
      para(
        "In this project, an SME approached us with a problem: inventory planning relied heavily on manual judgment and historical averages, which failed during demand fluctuations and seasonal changes.",
      ),
      heading("The Problem"),
      bullets([
        "No reliable demand forecast",
        "Overstock during low-demand periods",
        "Stockouts during peak demand",
        "Manual, intuition-based planning",
        "Limited visibility into trends and seasonality",
      ]),
      heading("Approach"),
      numbers([
        "Clean and aggregate historical sales data",
        "Analyze trends, seasonality, and volatility",
        "Apply Prophet for time series forecasting",
        "Generate forecasts with confidence intervals",
      ]),
      heading("Why Prophet?"),
      para(
        "Prophet was chosen for its interpretability, robustness to missing data, and ease of communication to business stakeholders. It allows teams to understand why forecasts change, not just see the output.",
      ),
      heading("Results"),
      bullets([
        "More stable inventory levels",
        "Reduced overstock",
        "Fewer stockouts",
        "Improved planning confidence",
      ]),
      heading("Business Impact"),
      para(
        "The forecasting pipeline reduced holding costs, improved cash flow, and enabled proactive inventory decisions. The SME moved from reactive planning to data-driven strategy.",
      ),
      heading("Conclusion"),
      para(
        "This project highlights how practical time series forecasting can deliver real operational value for SMEs when models are aligned with business needs and decision-making processes.",
      ),
    ),
  },

  {
    title: "Building a Used Car Price Prediction System",
    slug: "used-car-price-prediction",
    description:
      "A regression-based machine learning model with a user-facing interface to estimate used car values.",
    tags: ["Machine Learning", "Regression", "Web App"],
    cover: "/images/used-car.jpg",
    status: "draft",
    content: richText(
      para(
        "A regression-based machine learning model with a user-facing interface to estimate used car values.",
      ),
      para(
        "This article is still being written. See the related case study for the full technical breakdown.",
      ),
    ),
  },

  {
    title: "Energy Monitoring for Industrial Efficiency",
    slug: "energy-monitoring-system",
    description:
      "Real-time IoT-based monitoring and forecasting platform to reduce energy consumption and detect anomalies.",
    tags: ["IoT", "Energy", "Forecasting"],
    cover: "/images/energy-monitoring.jpg",
    status: "draft",
    content: richText(
      para(
        "Real-time IoT-based monitoring and forecasting platform to reduce energy consumption and detect anomalies.",
      ),
      para(
        "This article is still being written. See the related case study for the full technical breakdown.",
      ),
    ),
  },
];
