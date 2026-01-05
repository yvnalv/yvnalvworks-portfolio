"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

export default function Sparesync() {
    const screenshots = [
    "/images/projects/sparesync/sign-in.png",
    "/images/projects/sparesync/dashboard.png",
    "/images/projects/sparesync/transaction.png",
    "/images/projects/sparesync/traceability.png",
    "/images/projects/sparesync/report.png",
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
        SpareSync : Inventory Management
      </h1>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["Software Development", "Inventory", "UI/UX"].map((tag) => (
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
        src="/images/projects/sparesync/cover.png"
        alt="SpareSync Inventory System"
        width={1200}
        height={600}
        className="rounded object-cover w-full h-64 md:h-[400px] mb-10"
      />

      {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Background</h2>
        <p className="text-gray-300 leading-relaxed">
          Inventory management is a persistent challenge for small and medium enterprises (SMEs). Manual record-keeping or
          fragmented spreadsheets often lead to mismanagement of stock, delays in fulfillment, and revenue loss.
          SpareSync was built to offer our client a scalable, user-friendly inventory system tailored to their unique operational needs.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">The Problems</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Lack of real-time stock visibility</li>
          <li>Manual errors in order tracking and inventory logs</li>
          <li>No integration between sales, purchases, and stock movement</li>
          <li>Inability to generate quick reports for business decisions</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Our Approach</h2>
        <p className="text-gray-300 leading-relaxed">
          We collaborated directly with client team to understand daily workflows, pain points, and technology familiarity.
          Instead of forcing enterprise-grade systems, we focused on intuitive, web-based solutions with role-based access and responsive design.
        </p>
      </section>
      
      
      <section className="mt-14">
        <h2 className="text-2xl font-semibold mb-6">Project Showcase</h2>

        <div className="relative w-full max-w-6xl h-[230px] md:h-[500px] mx-auto overflow-hidden rounded shadow-lg border border-zinc-700">
            <Image
            src={screenshots[index]}
            alt={`Screenshot ${index + 1}`}
            fill
            className="object-cover transition-opacity duration-300"
            />

            {/* Arrows */}
            <button
            onClick={prevImage}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-zinc-800/70 hover:bg-zinc-700 text-white p-2 rounded-full"
            >
            <ChevronLeft className="w-5 h-5" />
            </button>
            <button
            onClick={nextImage}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-zinc-800/70 hover:bg-zinc-700 text-white p-2 rounded-full"
            >
            <ChevronRight className="w-5 h-5" />
            </button>
        </div>

        <p className="text-sm text-gray-400 text-center mt-3 mb-4">
            Toggle to explore key features of the SpareSync inventory dashboard.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Methodology & Key Features</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Fully responsive dashboard using C# and ASP.Net</li>
          <li>Relational database schema to track stock, suppliers, customers, and transactions</li>
          <li>Role-based authentication and secure admin access</li>
          <li>Provides insights on usage trends, stock turnover, and demand forecasting.</li>
          <li>Stock alerts and low-inventory notifications</li>
          <li>Exportable reports and transaction logs</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Results</h2>
        <p className="text-gray-300 leading-relaxed">
          After implementation, our client reported over 40% reduction in stock discrepancies and were able to fulfill orders 30% faster.
          Business owners also gained clarity over sales trends and were empowered to make data-driven restocking decisions.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Benefits</h2>
        <div className="text-gray-300 leading-relaxed">
          <ul className="list-disc list-inside space-y-2">
            <li>Save 80% from the manual transaction time & eliminate paper usage.</li>
            <li>Real-time stock level monitoring</li>
            <li>Reduced overstock and stockouts</li>
            <li>Faster transaction processing</li>
          </ul>
        </div>
      </section>

    </div>
  );
}
