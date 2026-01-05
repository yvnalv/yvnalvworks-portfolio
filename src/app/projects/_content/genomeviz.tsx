"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

export default function GenomeVisualization() {
  const screenshots = [
    "/images/projects/genome/genomeviz.png",
    // "/images/projects/genome/showcase-2.png",
    // "/images/projects/genome/showcase-3.png",
    // "/images/projects/genome/showcase-4.png",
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
        Genome Visualization
      </h1>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["Bioinformatics", "Data Visualization"].map((tag) => (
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
        src="/images/projects/genome/cover.png"
        alt="Genome Visualization Project"
        width={1200}
        height={600}
        className="rounded object-cover w-full h-64 md:h-[400px] mb-10"
      />

      {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Background</h2>
        <p className="text-gray-300 leading-relaxed">
          A research client approached me with a specific request: “Recreate this comparative genome figure from our raw Fasta and
          GenBank (.gbk) files.” The reference image showed multiple genome tracks with gene arrows and synteny ribbons connecting
          homologous regions. I had experience with data visualization, but genome visualization, working with .gbk, annotations, and
          synteny was a new territory.
        </p>
        <p className="text-gray-300 leading-relaxed mt-4">
          I came in as a beginner to genome visualization. To bridge the gap, I studied annotation standards and file formats,
          experimented with multiple alignment outputs, and tuned figure layouts (tracks, arrows, ribbons, labels, and scale bars) to
          reach a clean, client-ready result. It broadened my horizon and revealed real demand for specialized, reproducible genomics
          visuals.
        </p>

        <p className="text-sm text-gray-400 leading-relaxed mt-4">
          Note: Any images used during development were client-provided references for layout parity and are not the project output.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">The Problems</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>Transform raw FASTA / GenBank (.gbk) into a publication-quality comparative genome figure</li>
          <li>Extract correct genomic features (CDS, tRNA, rRNA) and their orientations for gene arrows</li>
          <li>Compute reliable synteny blocks from alignment outputs and connect homologous regions cleanly</li>
          <li>Match the client’s target style (track spacing, arrow design, colors, ribbon opacity, labels, and scale bars)</li>
          <li>Keep the workflow reproducible, modular, and extendable to new genomes</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Our Approach</h2>
        <p className="text-gray-300 leading-relaxed">
          I built an end-to-end pipeline that goes from raw assemblies and GenBank files to a client-ready comparative genome figure.
          When only FASTA was available, I performed structural and functional annotation first, then generated synteny blocks via
          alignments, parsed features and coordinates programmatically, and rendered the final plot with a consistent styling system.
        </p>

        <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded p-4">
          <h3 className="text-lg font-semibold mb-2">End-to-end workflow</h3>
          <ol className="list-decimal list-inside text-gray-300 leading-relaxed space-y-2">
            <li>Receive data</li>
            <li>Quality checks</li>
            <li>Structural &amp; functional annotation (if only FASTA is provided)</li>
            <li>Similarity search and reference curation</li>
            <li>Pairwise/multi-genome alignment for synteny</li>
            <li>Parsing and integration</li>
            <li>Visualization</li>
          </ol>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Architecture</h2>

        <div className="bg-zinc-900 border border-zinc-800 rounded p-4">
          <pre className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
{`Input Data
- FASTA (genome assemblies)
- GenBank (.gbk) (annotations)

Pipeline
1) Quality checks
2) (Optional) Annotation: Prokka
3) Similarity search / alignments: BLAST+ / MUMmer
4) Parsing & integration: Biopython
5) Visualization: pyGenomeViz

Outputs
- High-resolution figures (PNG / SVG / PDF)
- Summary tables (gene counts, genome sizes, alignment coverage)`}
          </pre>
        </div>

        <p className="text-gray-300 leading-relaxed mt-4">
          The workflow was designed to be reproducible and modular: each stage can be rerun independently, parameters are centralized,
          and adding a new genome only requires adding the input files and updating the configuration.
        </p>
      </section>

      {/* Showcase */}
      <section className="mt-14">
        <h2 className="text-2xl font-semibold mb-6">Project Showcase</h2>

        <div className="relative w-full max-w-6xl h-[230px] md:h-[500px] mx-auto overflow-hidden rounded shadow-lg border border-zinc-700">
          <Image
            src={screenshots[index]}
            alt={`Genome visualization screenshot ${index + 1}`}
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
          Swipe to preview multi-genome tracks, gene arrows, synteny ribbons, and export-ready layouts.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Methodology &amp; Key Features</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li><b>Input:</b> Raw genome assemblies (FASTA) and GenBank (.gbk) files</li>
          <li><b>Goal:</b> Publication-quality comparative plot replicating the client’s layout and labeling style</li>
          <li><b>Constraints:</b> Reproducible, modular, and easy to extend to new genomes</li>
          <li><b>Annotation:</b> Prokka (when only FASTA was provided)</li>
          <li><b>Alignments:</b> BLAST+ / MUMmer for similarity search and synteny blocks</li>
          <li><b>Parsing:</b> Biopython for features, coordinates, and metadata extraction</li>
          <li><b>Visualization:</b> pyGenomeViz for multi-track genome plots with synteny ribbons</li>
          <li><b>Export:</b> High-resolution PNG/SVG/PDF for publication and reporting</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Challenges</h2>
        <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
          <li>
            <b>Domain onboarding:</b> Understanding FASTA/GBK/GFF formats, feature types (CDS, tRNA, rRNA), and annotation conventions.
          </li>
          <li>
            <b>Toolchain choice:</b> Selecting a pipeline that could go from raw assemblies to annotated, plottable genomes and robust
            synteny blocks.
          </li>
          <li>
            <b>Visual parity:</b> Matching track spacing, gene arrow styling, colors, ribbon opacity, labels, and scale bars while keeping
            the code reusable.
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Results</h2>
        <p className="text-gray-300 leading-relaxed">
          I delivered a client-ready, publication-quality comparative genome figure that matched the target layout and labeling style,
          supported by a reproducible and modular workflow. The output figures were exportable in high-resolution formats for research
          reporting and publication use.
        </p>

        <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded p-4">
          <h3 className="text-lg font-semibold mb-2">Deliverables</h3>
          <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2">
            <li>High-resolution figures (PNG / SVG / PDF)</li>
            <li>Summary tables (gene counts, genome sizes, alignment coverage)</li>
            <li>Reusable end-to-end pipeline ready to extend to additional genomes</li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Impact</h2>
        <div className="text-gray-300 leading-relaxed">
          <p className="mb-4">
            This project broadened my horizon beyond “generic” data visualization into a niche with real demand: genome and comparative
            genomics visualization. I now see opportunities to support research teams, biotech startups, and labs that need
            publication-quality figures or automated pipelines for genomic data.
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Turned complex genomic data into clear, interpretable visuals</li>
            <li>Enabled reproducible figure generation with consistent styling</li>
            <li>Created a modular workflow that scales to new genomes with minimal effort</li>
            <li>Established a foundation for future genomics visualization services and pipelines</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
