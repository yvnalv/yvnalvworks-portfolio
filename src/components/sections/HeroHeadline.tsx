"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroHeadline() {
  const boxRef = useRef<HTMLSpanElement>(null);
  const [dim, setDim] = useState("214 x 64");

  useEffect(() => {
    const measure = () => {
      const el = boxRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setDim(`${Math.round(rect.width)} x ${Math.round(rect.height)}`);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    const id = window.setTimeout(measure, 150);
    return () => {
      window.removeEventListener("resize", measure);
      window.clearTimeout(id);
    };
  }, []);

  return (
    <h1 className="m-0 text-[clamp(1.9rem,5.2vw,3.65rem)] font-semibold leading-[1.24] tracking-[-0.04em] text-white">
      Building{" "}
      <span
        ref={boxRef}
        className="group/sel relative inline-block px-1.5 mx-0.5 border border-white/55 hover:border-accent transition-colors"
      >
        <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-white/15 group-hover/sel:bg-accent group-hover/sel:text-accent-ink px-1.5 py-0.5 font-mono text-xs font-medium leading-none tracking-normal text-ink transition-colors">
          {dim}
        </span>
        <span className="absolute -top-[3px] -left-[3px] w-[5px] h-[5px] bg-canvas border border-white/85" aria-hidden="true" />
        <span className="absolute -top-[3px] -right-[3px] w-[5px] h-[5px] bg-canvas border border-white/85" aria-hidden="true" />
        <span className="absolute -bottom-[3px] -left-[3px] w-[5px] h-[5px] bg-canvas border border-white/85" aria-hidden="true" />
        <span className="absolute -bottom-[3px] -right-[3px] w-[5px] h-[5px] bg-canvas border border-white/85" aria-hidden="true" />
        AI &amp; ML,
      </span>
      <br />
      <span className="word-wireframe">vision,</span> and{" "}
      <span className="relative inline-block">
        <span
          className="word-loupe-glass pointer-events-none absolute top-1/2 left-[18%] -translate-x-1/2 -translate-y-1/2 w-[clamp(36px,4.8vw,56px)] h-[clamp(36px,4.8vw,56px)] rounded-full border border-white/30"
          aria-hidden="true"
        />
        software.
      </span>
    </h1>
  );
}
