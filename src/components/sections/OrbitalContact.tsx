import type { CSSProperties } from "react";
import Container from "@/components/layout/Container";
import CopyEmailButton from "@/components/sections/CopyEmailButton";
import { getSiteSettings } from "@/lib/settings";

type OrbitalCursor = {
  label: string;
  tone: string;
  arrowColor: string;
  pos: CSSProperties;
  arrowStyle: CSSProperties;
};

const ORBITAL_CURSORS: OrbitalCursor[] = [
  {
    label: "PyTorch",
    tone: "bg-accent text-accent-ink",
    arrowColor: "#c1ff72",
    pos: { top: "11%", left: "26%", "--dx": "6px", "--dy": "-5px" } as CSSProperties,
    arrowStyle: { right: "-9px", bottom: "-9px" },
  },
  {
    label: "Computer Vision",
    tone: "bg-[#2563eb] text-white",
    arrowColor: "#2563eb",
    pos: { top: "8%", left: "44%", "--dx": "-4px", "--dy": "-6px" } as CSSProperties,
    arrowStyle: { left: "50%", bottom: "-11px", transform: "rotate(45deg)" },
  },
  {
    label: "FastAPI",
    tone: "bg-[#047857] text-white",
    arrowColor: "#047857",
    pos: { top: "11%", right: "23%", "--dx": "-6px", "--dy": "-4px" } as CSSProperties,
    arrowStyle: { left: "-9px", bottom: "-9px", transform: "rotate(90deg)" },
  },
  {
    label: "YOLO",
    tone: "bg-[#e11d48] text-white",
    arrowColor: "#e11d48",
    pos: { top: "24%", right: "10%", "--dx": "-5px", "--dy": "5px" } as CSSProperties,
    arrowStyle: { left: "-10px", bottom: "-4px", transform: "rotate(115deg)" },
  },
  {
    label: "Next.js",
    tone: "bg-[#f59e0b] text-[#080808]",
    arrowColor: "#f59e0b",
    pos: { top: "46%", right: "6%", "--dx": "-7px", "--dy": "-3px" } as CSSProperties,
    arrowStyle: { left: "-11px", top: "4px", transform: "rotate(140deg)" },
  },
  {
    label: "Payload CMS",
    tone: "bg-[#7c3aed] text-white",
    arrowColor: "#7c3aed",
    pos: { bottom: "22%", right: "11%", "--dx": "-5px", "--dy": "-6px" } as CSSProperties,
    arrowStyle: { left: "-9px", top: "-9px", transform: "rotate(180deg)" },
  },
  {
    label: "PostgreSQL",
    tone: "bg-[#047857] text-white",
    arrowColor: "#047857",
    pos: { bottom: "10%", right: "27%", "--dx": "4px", "--dy": "-6px" } as CSSProperties,
    arrowStyle: { left: "-6px", top: "-11px", transform: "rotate(205deg)" },
  },
  {
    label: "Docker",
    tone: "bg-[#2563eb] text-white",
    arrowColor: "#2563eb",
    pos: { bottom: "8%", left: "44%", "--dx": "5px", "--dy": "-5px" } as CSSProperties,
    arrowStyle: { left: "50%", top: "-11px", transform: "rotate(225deg)" },
  },
  {
    label: "Edge AI",
    tone: "bg-[#e11d48] text-white",
    arrowColor: "#e11d48",
    pos: { bottom: "11%", left: "23%", "--dx": "6px", "--dy": "-4px" } as CSSProperties,
    arrowStyle: { right: "-8px", top: "-10px", transform: "rotate(255deg)" },
  },
  {
    label: "Forecasting",
    tone: "bg-[#f59e0b] text-[#080808]",
    arrowColor: "#f59e0b",
    pos: { bottom: "26%", left: "9%", "--dx": "6px", "--dy": "4px" } as CSSProperties,
    arrowStyle: { right: "-10px", top: "-4px", transform: "rotate(285deg)" },
  },
  {
    label: "TypeScript",
    tone: "bg-zinc-800 text-zinc-100 border border-white/15",
    arrowColor: "#a1a1aa",
    pos: { top: "46%", left: "6%", "--dx": "7px", "--dy": "3px" } as CSSProperties,
    arrowStyle: { right: "-11px", top: "6px", transform: "rotate(320deg)" },
  },
  {
    label: "Analytics",
    tone: "bg-[#7c3aed] text-white",
    arrowColor: "#7c3aed",
    pos: { top: "23%", left: "11%", "--dx": "5px", "--dy": "6px" } as CSSProperties,
    arrowStyle: { right: "-9px", bottom: "-7px", transform: "rotate(345deg)" },
  },
];

export default async function OrbitalContact() {
  const { contactEmail } = await getSiteSettings();

  return (
    <Container id="orbital-contact" className="py-10">
      <div className="relative py-16 px-4 lg:py-32 lg:px-8 rounded-3xl overflow-hidden text-center">
        {/* Fine dark grid fading out radially to pure black */}
        <div
          className="orbital-grid-bg pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        {/* Desktop elliptical floating domain cursor tags */}
        <div
          className="hidden lg:block pointer-events-none absolute inset-0 z-10"
          aria-hidden="true"
        >
          {ORBITAL_CURSORS.map((c) => (
            <span
              key={c.label}
              style={c.pos}
              className={`cursor-drift absolute inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shadow-[0_6px_18px_rgba(0,0,0,0.45)] ${c.tone}`}
            >
              {c.label}
              <svg
                style={{ ...c.arrowStyle, color: c.arrowColor }}
                className="absolute w-[11px] h-[11px]"
                viewBox="0 0 12 12"
                fill="currentColor"
              >
                <path d="M1 1l9 4-4 1.8L4.2 11 1 1z" />
              </svg>
            </span>
          ))}
        </div>

        {/* Mobile/tablet compact tag ribbon */}
        <div
          className="lg:hidden relative z-10 flex flex-wrap justify-center gap-2 mb-6"
          aria-hidden="true"
        >
          {ORBITAL_CURSORS.slice(0, 6).map((c) => (
            <span
              key={c.label}
              className={`px-2.5 py-1 rounded-md text-xs font-medium ${c.tone}`}
            >
              {c.label}
            </span>
          ))}
        </div>

        {/* Centered CTA content */}
        <div className="relative z-20 max-w-[480px] mx-auto flex flex-col items-center gap-4">
          <h2 className="text-[clamp(1.85rem,4.2vw,2.85rem)] font-semibold tracking-[-0.04em] leading-[1.1] text-white">
            Want to{" "}
            <span className="relative inline-block">
              build
              <svg
                className="pointer-events-none absolute -left-[4%] -bottom-2 w-[108%] h-3"
                viewBox="0 0 120 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8.5C32 4.5 82 3.5 117 6.5"
                  stroke="#c1ff72"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M16 12C48 9.2 84 8.8 112 10.5"
                  stroke="#c1ff72"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  opacity="0.72"
                />
              </svg>
            </span>{" "}
            with me?
          </h2>

          <p className="text-ink-secondary text-[0.96rem] leading-relaxed">
            Have an AI, computer vision, or custom software project in mind? Send over your goals and data sources, and let&apos;s scope it together.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
            <a
              href={`mailto:${contactEmail}?subject=Project%20Inquiry`}
              className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-sm font-semibold transition-colors"
            >
              Email {contactEmail}
            </a>
            <CopyEmailButton email={contactEmail} />
          </div>
        </div>
      </div>
    </Container>
  );
}
