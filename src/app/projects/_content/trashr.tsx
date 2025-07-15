// src/app/projects/_content/trashr.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

export default function Trashr() {
  const screenshots = [
    "/images/projects/trashr/display.png",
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
        Trashr – Smart Trash Bin [Prototype]
      </h1>

      <div className="flex flex-wrap gap-2 mb-6">
        {["IoT", "Embedded Systems", "Real-time Monitoring", "Web Dashboard"].map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-3 py-1 rounded-sm"
          >
            {tag}
          </span>
        ))}
      </div>

      <Image
        src="/images/projects/trashr/cover.png"
        alt="Trashr Smart Bin"
        width={1200}
        height={600}
        className="rounded object-cover w-full h-64 md:h-[400px] mb-10"
      />

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Background</h2>
        <p className="text-gray-300 leading-relaxed">
          Waste management in public and corporate facilities often suffers from delayed collection and inefficient monitoring.
          Trashr was created to provide a smart bin solution using IoT sensors and cloud connectivity for proactive waste tracking and automation.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">The Problems</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Bins overflow without being noticed</li>
          <li>No visibility of fill levels or collection history</li>
          <li>Unhygienic manual operation of trash lids</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Our Approach</h2>
        <p className="text-gray-300 leading-relaxed">
          We combined microcontrollers, ultrasonic sensors, and WiFi modules to detect bin fill-level and environment.
          The system streams data in real time to a custom-built web dashboard, with automatic alerts and lid actuation using ultrasonic sensors.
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
          Navigate through Trashr smart trash monitoring interface and embedded control.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Methodology & Key Features</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>ESP32-based microcontroller with ultrasonic fill sensor</li>
          <li>Ultrasonic-based touchless lid opening mechanism</li>
          <li>Real-time web dashboard built with WebSocket/SignalR</li>
          <li>Cloud-hosted data logging for historical analysis</li>
          <li>Email/notification alert when fill-level exceeds threshold</li>
          <li>Remote lid control and device monitoring</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Results</h2>
        <p className="text-gray-300 leading-relaxed">
          Trashr is estimated to reduce unnecessary trash collection trips by 40%,
          and improve facility hygiene by eliminating lid contact entirely.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Benefits</h2>
        <div className="text-gray-300 leading-relaxed">
          <ul className="list-disc list-inside space-y-2">
            <li>Real-time fill status monitoring</li>
            <li>Contactless and hygienic trash bin operation</li>
            <li>Data-driven waste collection planning</li>
            <li>Improved public cleanliness and operational efficiency</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
