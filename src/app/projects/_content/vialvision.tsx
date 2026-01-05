"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

export default function VialVision() {
  const screenshots = [
    "/images/projects/vialvision/cover.png",
    "/images/projects/vialvision/upload.png",
    "/images/projects/vialvision/detection.png",
    "/images/projects/vialvision/streaming.png",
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
        VialVision : Edge-AI Computer Vision
      </h1>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["Computer Vision", "YOLO", "Edge AI", "Raspberry Pi", "FastAPI"].map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-3 py-1 rounded-sm"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Cover */}
      <Image
        src="/images/projects/vialvision/cover.png"
        alt="VialVision Edge AI Computer Vision"
        width={1200}
        height={600}
        className="rounded object-cover w-full h-64 md:h-[400px] mb-10"
      />

      {/* Background */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Background</h2>
        <p className="text-gray-300 leading-relaxed">
          Manual inspection of test tubes and vials in laboratories and small-scale manufacturing environments is often slow,
          subjective, and difficult to scale. Cloud-based vision solutions introduce latency, infrastructure cost, and dependency
          on network availability.
        </p>
        <p className="text-gray-300 leading-relaxed mt-4">
          VialVision is an ongoing project exploring whether a low-cost edge device—Raspberry Pi—can reliably run deep learning–based
          computer vision to detect, classify, and measure test tube outputs fully on-device.
        </p>
      </section>

      {/* Problems */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">The Problems</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Manual inspection lacks consistency and traceability</li>
          <li>Cloud inference adds latency and infrastructure complexity</li>
          <li>Edge devices have limited CPU, memory, and thermal headroom</li>
          <li>Camera pipelines introduce color and white-balance inconsistencies</li>
          <li>A usable system requires both UI and API, not just a trained model</li>
        </ul>
      </section>

      {/* Approach */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Our Approach</h2>
        <p className="text-gray-300 leading-relaxed">
          VialVision is designed as an end-to-end edge AI system rather than a standalone model. The solution combines optimized YOLO
          inference, a FastAPI backend, and a lightweight web interface to support both image upload prediction and future live
          streaming.
        </p>

        <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded p-4">
          <h3 className="text-lg font-semibold mb-2">Key Design Principles</h3>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Fully on-device inference (no cloud dependency)</li>
            <li>Modular architecture (model, API, UI decoupled)</li>
            <li>Low-latency and resource-aware design for Raspberry Pi</li>
            <li>API-first approach for future system integration</li>
          </ul>
        </div>
      </section>

      {/* Architecture */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Architecture</h2>

        <div className="bg-zinc-900 border border-zinc-800 rounded p-4">
          <pre className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
{`Camera / Image Upload
        │
        ▼
Raspberry Pi (Edge)
- YOLO Inference
- Pre/Post Processing
        │
        ▼
FastAPI Backend
- REST API (/predict)
- Future WebSocket Stream
        │
        ▼
Web Interface
- Image Upload
- Visualized Detections`}
          </pre>
        </div>

        <p className="text-gray-300 leading-relaxed mt-4">
          The architecture cleanly separates hardware interaction, inference logic, API exposure, and UI rendering, enabling rapid
          experimentation without coupling changes across layers.
        </p>
      </section>

      {/* Showcase */}
      <section className="mt-14">
        <h2 className="text-2xl font-semibold mb-6">Project Showcase</h2>

        <div className="relative w-full max-w-6xl h-[230px] md:h-[500px] mx-auto overflow-hidden rounded shadow-lg border border-zinc-700">
          <Image
            src={screenshots[index]}
            alt={`VialVision screenshot ${index + 1}`}
            fill
            className="object-cover"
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
          Edge inference results showing bounding boxes, labels, and confidence scores.
        </p>
      </section>

      {/* Results */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Results (Ongoing)</h2>
        <p className="text-gray-300 leading-relaxed">
          VialVision has reached a working end-to-end prototype. Image upload prediction produces annotated outputs, and the FastAPI
          service runs reliably on Raspberry Pi. Current work focuses on performance optimization, camera color stability, and
          preparing the system for live stream inference.
        </p>
      </section>

      {/* Impact */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Impact</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Validates feasibility of edge-AI inspection on low-cost hardware</li>
          <li>Provides a reusable blueprint for future CV-based inspection systems</li>
          <li>Reduces reliance on manual inspection and subjective judgment</li>
          <li>Creates a strong foundation for scaling into production or research deployments</li>
        </ul>
      </section>
    </div>
  );
}
