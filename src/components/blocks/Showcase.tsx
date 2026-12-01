"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

export type ShowcaseImage = {
  url: string;
  alt: string;
};

/**
 * Screenshot carousel. Client component — the only interactive part of a
 * project page. Data comes from the CMS; behaviour matches the original.
 */
export default function Showcase({
  heading,
  images,
  note,
}: {
  heading?: string | null;
  images: ShowcaseImage[];
  note?: string | null;
}) {
  const [index, setIndex] = useState(0);

  if (images.length === 0) return null;

  const prevImage = () =>
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextImage = () =>
    setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <section className="mt-14">
      {heading && <h2 className="text-2xl font-semibold mb-6">{heading}</h2>}

      <div className="vercel-bezel-static vercel-bezel-silver p-2.5 rounded-[20px] max-w-6xl mx-auto">
        <div className="relative w-full aspect-[16/9] overflow-hidden rounded-xl border border-white/[0.08] bg-surface">
          <Image
            src={images[index].url}
            alt={images[index].alt}
            fill
            className="object-cover transition-opacity duration-300"
          />

          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-surface/80 hover:bg-surface-hover border border-border-subtle text-white p-2 rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-surface/80 hover:bg-surface-hover border border-border-subtle text-white p-2 rounded-full"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {note && (
        <p className="text-sm text-gray-400 text-center mt-3 mb-4">{note}</p>
      )}
    </section>
  );
}
