"use client";

import Container from "@/components/layout/Container";

export default function InventoryForecastingArticle() {
  return (
    <Container className="py-30 md:py-40">
      <article className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Optimizing Inventory Forecasting with Time Series Models
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            How we helped an SME improve their inventory strategy using Prophet
            and data-driven insights.
          </p>
        </header>

        {/* Content */}
        <section className="space-y-10 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold mb-3">Background</h2>
            <p>
              Inventory planning is a recurring challenge for small and
              medium-sized enterprises (SMEs). Too much stock increases holding
              costs and cash lockup, while too little stock leads to missed sales
              and operational disruption.
            </p>
            <p className="mt-3">
              In this project, an SME approached us with a problem: inventory
              planning relied heavily on manual judgment and historical averages,
              which failed during demand fluctuations and seasonal changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">The Problem</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>No reliable demand forecast</li>
              <li>Overstock during low-demand periods</li>
              <li>Stockouts during peak demand</li>
              <li>Manual, intuition-based planning</li>
              <li>Limited visibility into trends and seasonality</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Approach</h2>
            <ol className="list-decimal list-inside space-y-2">
              <li>Clean and aggregate historical sales data</li>
              <li>Analyze trends, seasonality, and volatility</li>
              <li>Apply Prophet for time series forecasting</li>
              <li>Generate forecasts with confidence intervals</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Why Prophet?</h2>
            <p>
              Prophet was chosen for its interpretability, robustness to missing
              data, and ease of communication to business stakeholders. It allows
              teams to understand why forecasts change, not just see the output.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Results</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>More stable inventory levels</li>
              <li>Reduced overstock</li>
              <li>Fewer stockouts</li>
              <li>Improved planning confidence</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Business Impact</h2>
            <p>
              The forecasting pipeline reduced holding costs, improved cash
              flow, and enabled proactive inventory decisions. The SME moved
              from reactive planning to data-driven strategy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">Conclusion</h2>
            <p>
              This project highlights how practical time series forecasting can
              deliver real operational value for SMEs when models are aligned
              with business needs and decision-making processes.
            </p>
          </section>
        </section>
      </article>
    </Container>
  );
}
