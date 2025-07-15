// src/app/projects/_content/price-tracker.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

export default function PriceTracker() {
  const screenshots = [
    "/images/projects/price-tracker/dashboard.png",
    "/images/projects/price-tracker/scraper-logic.png",
    "/images/projects/price-tracker/email-alert.png",
    "/images/projects/price-tracker/history.png",
    "/images/projects/price-tracker/competitor-compare.png",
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
      <h1 className="text-3xl md:text-5xl font-bold mb-4">
        E-Commerce Price Tracker – Real-Time Scraper & Alert System
      </h1>

      <div className="flex flex-wrap gap-2 mb-6">
        {["Web Scraping", "Automation", "Competitive Intelligence"].map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-3 py-1 rounded-sm"
          >
            {tag}
          </span>
        ))}
      </div>

      <Image
        src="/images/projects/pricetracker/cover.png"
        alt="E-Commerce Price Tracker"
        width={1200}
        height={600}
        className="rounded object-cover w-full h-64 md:h-[400px] mb-10"
      />

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Background</h2>
        <p className="text-gray-300 leading-relaxed">
          With e-commerce becoming highly competitive, sellers and marketing teams need tools to monitor competitor pricing and optimize their own strategies.
          This system helps automate product price tracking across multiple online stores in real-time.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">The Problems</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Manual competitor research is time-consuming</li>
          <li>No centralized dashboard to view historical price trends</li>
          <li>Lack of price alerts for sudden changes or deals</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Our Approach</h2>
        <p className="text-gray-300 leading-relaxed">
          We created a web scraping engine that automatically pulls price, stock, and discount data from competitor sites.
          Data is stored and analyzed over time to detect pricing patterns. Alerts are sent when significant changes occur,
          empowering businesses to make real-time pricing decisions.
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
          Walkthrough of data scraping, alerting, and dashboard modules.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Methodology & Key Features</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Scraper built using Python, Requests, and BeautifulSoup</li>
          <li>Headless browser</li>
          <li>Automated schedulers with cron and background workers</li>
          <li>Price change alert system via email</li>
          <li>Interactive dashboard with product trend history</li>
          <li>Price comparison across marketplaces</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Results</h2>
        <p className="text-gray-300 leading-relaxed">
          Users gained visibility into how competitors were adjusting prices in real-time.
          Businesses using this tool optimized their promotions more effectively and gained a data-backed advantage in flash sales and discount seasons.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Benefits</h2>
        <div className="text-gray-300 leading-relaxed">
          <ul className="list-disc list-inside space-y-2">
            <li>Up-to-date insights into competitor pricing strategies</li>
            <li>Immediate alerts reduce decision latency</li>
            <li>Improved pricing optimization for maximum revenue</li>
            <li>Fully automated, no manual input required</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
