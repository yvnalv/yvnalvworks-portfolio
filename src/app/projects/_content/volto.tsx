"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

export default function Volto() {
    const screenshots = [
    "/images/projects/volto/dashboard.png",
    "/images/projects/volto/devices.png",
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
        Volto : Real-time Energy Monitoring
      </h1>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["Machine Learning", "IoT", "Dashboard"].map((tag) => (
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
        src="/images/projects/volto/cover.png"
        alt="Volto Energy Monitoring System"
        width={1200}
        height={600}
        className="rounded object-cover w-full h-64 md:h-[400px] mb-10"
      />

      {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Background</h2>
        <p className="text-gray-300 leading-relaxed">
          Industrial facilities often lack visibility into real-time electricity consumption. This results in higher operational costs,
          unexpected power surges, and difficulty identifying inefficiencies. Volto was designed to empower energy-conscious businesses
          with live monitoring, predictive insights, and actionable alerts.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">The Problems</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>No centralized dashboard for energy usage across devices</li>
          <li>Lack of forecasting to predict peak hours or abnormal usage</li>
          <li>Manual meter readings prone to delays and errors</li>
          <li>Limited data access for different teams (engineers, managers, QA)</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Our Approach</h2>
        <p className="text-gray-300 leading-relaxed">
          Volto was architected as a modular system using .NET (ASP.NET, SignalR), SQL Server, and modern frontend frameworks.
          We implemented secure APIs for data ingestion, a real-time WebSocket-based chart dashboard, and role-based access control
          tailored to different user personas.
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
          Swipe to preview Volto’s real-time dashboard and forecasting features.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Methodology & Key Features</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>ESP32 devices send voltage, current, power factor data over MQTT</li>
          <li>Backend API ingests and stores data securely with JWT authentication</li>
          <li>Real-time dashboards using SignalR and responsive chart updates</li>
          <li>Forecasting using ML models to predict kWh and cost trends</li>
          <li>Anomaly detection to catch unusual power spikes automatically</li>
          <li>Role-based UI: admins, QA, engineers, and guests</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Results</h2>
        <p className="text-gray-300 leading-relaxed">
          After deploying Volto, our industrial client was able to cut electricity costs by over 25% in the first quarter alone.
          Engineering teams detected faulty equipment early, and management gained real-time visibility into energy use patterns.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Benefits</h2>
        <div className="text-gray-300 leading-relaxed">
          <ul className="list-disc list-inside space-y-2">
            <li>Reduce energy costs and carbon footprint</li>
            <li>Enable data-driven maintenance schedules</li>
            <li>Prevent production disruptions from overloads</li>
            <li>Empower teams with live, historical, and predictive insights</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
