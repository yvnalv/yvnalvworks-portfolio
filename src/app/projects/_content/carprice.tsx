// src/app/projects/_content/car-price-prediction.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

export default function CarPricePrediction() {
  const screenshots = [
    "/images/projects/car-price/eda.png",
    "/images/projects/car-price/preprocessing.png",
    "/images/projects/car-price/model.png",
    "/images/projects/car-price/api.png",
    "/images/projects/car-price/frontend.png",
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
        Used Car Price Prediction – ML API Deployment
      </h1>

      <div className="flex flex-wrap gap-2 mb-6">
        {["Machine Learning", "Data Scraping", "API Deployment"].map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-3 py-1 rounded-sm"
          >
            {tag}
          </span>
        ))}
      </div>

      <Image
        src="/images/projects/carpriceprediction/cover.png"
        alt="Used Car Price Prediction"
        width={1200}
        height={600}
        className="rounded object-cover w-full h-64 md:h-[400px] mb-10"
      />

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Background</h2>
        <p className="text-gray-300 leading-relaxed">
          In the second-hand car market, determining a fair market price is crucial for both sellers and buyers.
          This project aims to leverage machine learning to predict used car prices based on various attributes such as brand, mileage, transmission, fuel type, and more.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">The Problems</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Manual price estimation is inconsistent and subjective</li>
          <li>High price variability across similar car listings</li>
          <li>Lack of structured pricing tools for individual sellers</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Our Approach</h2>
        <p className="text-gray-300 leading-relaxed">
          We collected historical car listings using web scraping from a popular Indonesian used car e-commerce website.
          After performing exploratory data analysis and preprocessing, we trained a regression model to learn from relevant features.
          The trained model was deployed via a RESTful API using FastAPI, enabling easy access to the prediction service.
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
          Explore the full ML workflow from data collection to API deployment.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Methodology & Key Features</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Python-based web scraping using BeautifulSoup and Selenium</li>
          <li>EDA and feature engineering with Pandas, Seaborn, and Scikit-learn</li>
          <li>Model selection and evaluation using MAE and RMSE metrics</li>
          <li>Deployment via API</li>
          <li>JSON-based API response for easy frontend integration</li>
          <li>Integrated with a simple UI form to test predictions</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Results</h2>
        <p className="text-gray-300 leading-relaxed">
          The deployed model achieved an MAE of less than IDR 5 million and provided consistent price estimates across
          various car brands and conditions. The API was used by internal users to evaluate pricing scenarios quickly.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Benefits</h2>
        <div className="text-gray-300 leading-relaxed">
          <ul className="list-disc list-inside space-y-2">
            <li>Fast, automated price estimation</li>
            <li>Improved buyer-seller transparency</li>
            <li>Reusable API for future frontend or mobile apps</li>
            <li>Scalable backend ready for marketplace integration</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
