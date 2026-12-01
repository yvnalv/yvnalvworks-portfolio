import Link from "next/link";
import { getSiteSettings } from "@/lib/settings";
import HeroHeadline from "@/components/sections/HeroHeadline";

export default async function Hero() {
  const { hero } = await getSiteSettings();

  return (
    <section className="relative py-20 md:py-28 px-4 sm:px-6 overflow-hidden text-center">
      {/* Concentric orbital hairlines centered behind the hero headline */}
      <div
        className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute rounded-full border border-white/[0.035] w-[min(780px,150vw)] h-[min(780px,150vw)]" />
        <div className="orbit-ring-spin-reverse absolute rounded-full border border-white/[0.055] w-[min(560px,118vw)] h-[min(560px,118vw)]">
          <svg
            className="absolute top-[24%] left-[7%] w-[9px] h-[9px] text-white/55"
            viewBox="0 0 12 12"
            fill="currentColor"
          >
            <path d="M6 0L7.2 4.8L12 6L7.2 7.2L6 12L4.8 7.2L0 6L4.8 4.8Z" />
          </svg>
        </div>
        <div className="orbit-ring-spin absolute rounded-full border border-white/[0.09] w-[min(360px,84vw)] h-[min(360px,84vw)]">
          <svg
            className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-[9px] h-[9px] text-accent"
            viewBox="0 0 12 12"
            fill="currentColor"
          >
            <path d="M6 0L7.2 4.8L12 6L7.2 7.2L6 12L4.8 7.2L0 6L4.8 4.8Z" />
          </svg>
          <svg
            className="absolute bottom-[18%] right-[8%] w-[9px] h-[9px] text-white/55"
            viewBox="0 0 12 12"
            fill="currentColor"
          >
            <path d="M6 0L7.2 4.8L12 6L7.2 7.2L6 12L4.8 7.2L0 6L4.8 4.8Z" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-[780px] mx-auto flex flex-col items-center gap-6">
        <HeroHeadline />

        <p className="max-w-[52ch] text-ink-secondary text-[clamp(0.96rem,1.5vw,1.08rem)] leading-relaxed whitespace-pre-line">
          {hero.intro}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-[0.9rem] font-semibold transition-colors"
          >
            View Projects
          </Link>
          <a
            href={hero.resume}
            download
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-elevated hover:bg-surface-hover text-ink text-[0.9rem] font-medium border border-line hover:border-line-strong transition-colors"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
