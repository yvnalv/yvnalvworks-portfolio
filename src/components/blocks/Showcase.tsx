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
      {heading && (
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 className="text-[22px] md:text-[24px] font-semibold tracking-[-0.025em] text-ink">
            {heading}
          </h2>
          {images.length > 1 && (
            <span className="font-mono text-[12px] text-ink-muted tabular-nums">
              {index + 1} / {images.length}
            </span>
          )}
        </div>
      )}

      <div className="bezel-card-static bezel-tint-silver p-2.5 rounded-[20px]">
        <div className="relative w-full aspect-[16/9] overflow-hidden rounded-xl border border-white/[0.08] bg-surface">
          <Image
            src={images[index].url}
            alt={images[index].alt}
            fill
            sizes="(max-width: 768px) 100vw, 960px"
            className="object-cover transition-opacity duration-300"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border border-line-strong bg-canvas/80 backdrop-blur-md text-ink hover:border-ink/40 hover:bg-canvas transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border border-line-strong bg-canvas/80 backdrop-blur-md text-ink hover:border-ink/40 hover:bg-canvas transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {note && (
        <p className="text-[13px] text-ink-muted text-center mt-3 mb-4 leading-relaxed">
          {note}
        </p>
      )}
    </section>
  );
}
