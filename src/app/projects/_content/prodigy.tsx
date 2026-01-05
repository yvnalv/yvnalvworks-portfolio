"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

export default function Prodigy() {
  const screenshots = [
    "/images/projects/prodigy/prodigy-home.png",
    "/images/projects/prodigy/prodigy-plan.png",
  ];

  const [index, setIndex] = useState(0);

  const prevImage = () => {
    setIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="max-w-5xl mx-auto py-30 md:py-40 px-4">
      {/* Title */}
      <h1 className="text-3xl md:text-5xl font-bold mb-4">
        Prodigy : Production Monitoring System
      </h1>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["Manufacturing", "Real-time System", "Dashboard", "Traceability"].map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-3 py-1 rounded-sm"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Cover Image */}
      <Image
        src="/images/projects/prodigy/cover.png"
        alt="Prodigy Production Monitoring System"
        width={1200}
        height={600}
        className="rounded object-cover w-full h-64 md:h-[400px] mb-10"
      />

      {/* Background */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Background</h2>
        <p className="text-gray-300 leading-relaxed">
          Production lines often rely on fragmented tools, manual logs, spreadsheets, and isolated systems, that make it hard to see what’s
          happening on the shop floor in real time. This creates gaps in traceability, delays issue detection, and limits data-driven
          decision-making for supervisors and managers.
        </p>
        <p className="text-gray-300 leading-relaxed mt-4">
          Prodigy was built as a full-scale Production Monitoring System to improve traceability, productivity visibility, and operational
          control by connecting real-time data capture on the line with web dashboards and API-driven integrations.
        </p>
      </section>

      {/* The Problems */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">The Problems</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Limited real-time visibility into productivity (cycle time, output, downtime, headcount)</li>
          <li>Traceability gaps: difficult to track operators, products, and process history end-to-end</li>
          <li>Manual recording increases delays and errors, slowing down response on the shop floor</li>
          <li>Disconnected systems prevent consistent reporting and actionable insights</li>
          <li>Model change events disrupt flow and require fast, controlled updates on the line</li>
        </ul>
      </section>

      {/* Our Approach */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Our Approach</h2>
        <p className="text-gray-300 leading-relaxed">
          I designed Prodigy as an integrated ecosystem: desktop applications for real-time floor data capture, a web dashboard for
          management visibility, and robust APIs to unify communication between components. The system focuses on fast operator workflows,
          reliable data capture, and clear dashboards that translate shop floor events into actionable KPIs.
        </p>

        <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded p-4">
          <h3 className="text-lg font-semibold mb-2">Key Contributions</h3>
          <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
            <li>Developed desktop applications for real-time data collection on the production floor</li>
            <li>Built web-based dashboards to deliver actionable productivity and performance insights</li>
            <li>Created robust API integrations to ensure smooth communication across systems and platforms</li>
          </ul>
        </div>
      </section>

      {/* Architecture */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Architecture</h2>

        <div className="bg-zinc-900 border border-zinc-800 rounded p-4">
          <pre className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
{`Shop Floor (Operators / Stations)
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
(live indicators for floor performance tracking)`}
          </pre>
        </div>

        <p className="text-gray-300 leading-relaxed mt-4">
          The system separates data capture, API logic, storage, and presentation so each part can evolve independently. This design keeps
          the shop-floor workflow fast while maintaining reliable data consistency for reporting and traceability.
        </p>
      </section>

      {/* Project Showcase */}
      <section className="mt-14">
        <h2 className="text-2xl font-semibold mb-6">Project Showcase</h2>

        <div className="relative w-full max-w-6xl h-[230px] md:h-[500px] mx-auto overflow-hidden rounded shadow-lg border border-zinc-700">
          <Image
            src={screenshots[index]}
            alt={`Prodigy screenshot ${index + 1}`}
            fill
            className="object-cover transition-opacity duration-300"
          />

          {/* Arrows */}
          <button
            onClick={prevImage}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-zinc-800/70 hover:bg-zinc-700 text-white p-2 rounded-full"
            aria-label="Previous screenshot"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-zinc-800/70 hover:bg-zinc-700 text-white p-2 rounded-full"
            aria-label="Next screenshot"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-gray-400 text-center mt-3 mb-4">
          Swipe to preview production dashboards, plan tracking, barcode workflows, and traceability views.
        </p>
      </section>

      {/* Methodology & Key Features */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Methodology &amp; Key Features</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>
            <b>Production Plan Management</b> – Schedule and track daily production targets
          </li>
          <li>
            <b>Productivity Data Capture</b> – Monitor cycle time, headcount, line capacity, and downtime
          </li>
          <li>
            <b>Model Change Functionality</b> – Quickly update product models with minimal disruption
          </li>
          <li>
            <b>Barcode Scanning System</b> – Operator identification, product tracking, and activity logging
          </li>
          <li>
            <b>Traceability System</b> – Track components and processes for product quality and compliance
          </li>
          <li>
            <b>Interactive Dashboards</b> – Real-time productivity insights for supervisors and managers
          </li>
          <li>
            <b>Production Display Monitoring</b> – Visual indicators on the shop floor for live performance tracking
          </li>
        </ul>
      </section>

      {/* Results */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Results</h2>
        <p className="text-gray-300 leading-relaxed">
          Prodigy improved visibility and control on the production line by centralizing plan tracking, real-time data capture, and
          traceability records into one system. Supervisors gained faster insight into performance issues, while management could make
          data-driven decisions using consistent KPIs and real-time dashboards.
        </p>
      </section>

      {/* Impact */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Impact</h2>
        <div className="text-gray-300 leading-relaxed">
          <ul className="list-disc list-inside space-y-2">
            <li>Improved traceability by linking operators, products, and process history end-to-end</li>
            <li>Reduced manual recording and improved accuracy of shop-floor events and KPIs</li>
            <li>Enabled real-time monitoring and faster response to downtime and performance drops</li>
            <li>Delivered actionable dashboards for supervisors and managers to drive productivity improvements</li>
            <li>Created a scalable foundation for future integrations across production lines and systems</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
