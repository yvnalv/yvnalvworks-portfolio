import Link from "next/link";
import Container from "@/components/layout/Container";

export type ServiceCard = {
  title: string;
  slug: string;
  description: string;
  icon: string | null;
  tags?: string[];
};

function ServiceArt({ slug, index }: { slug: string; index: number }) {
  const variant =
    slug.includes("vision")
      ? "vision"
      : slug.includes("ai")
        ? "ml"
        : slug.includes("data")
          ? "matrix"
          : slug.includes("software")
            ? "nodes"
            : (["matrix", "ml", "vision", "nodes"][index % 4] as
                | "vision"
                | "ml"
                | "matrix"
                | "nodes");

  if (variant === "vision") {
    return (
      <div className="relative flex-1 min-h-[185px] grid place-items-center overflow-hidden p-6 art-drafting">
        <div className="relative inline-flex items-center gap-2.5 text-[clamp(1.5rem,3vw,2.15rem)] font-semibold tracking-[-0.04em] text-zinc-300 group-hover:text-white group-hover:scale-[1.03] transition-all duration-300">
          <span
            className="inline-block w-4 h-4 border-2 border-accent rounded-[3px]"
            aria-hidden="true"
          />
          <span>Vision AI</span>
        </div>
      </div>
    );
  }

  if (variant === "ml") {
    return (
      <div className="relative flex-1 min-h-[185px] grid place-items-center overflow-hidden p-6 art-fluted">
        <div className="relative px-7 py-3 rounded-[22px] border-[1.5px] border-white/35 group-hover:border-accent group-hover:-translate-y-0.5 bg-black/65 text-[clamp(1.65rem,3vw,2.35rem)] font-bold tracking-[-0.03em] text-white transition-all duration-300">
          ML API
        </div>
      </div>
    );
  }

  if (variant === "matrix") {
    const glyphs = [
      { label: "SQL", lit: false },
      { label: "KPI", lit: true },
      { label: "CSV", lit: false },
      { label: "ETL", lit: false },
      { label: "EDA", lit: false },
      { label: "BI", lit: true },
      { label: "PY", lit: false },
      { label: "PD", lit: false },
      { label: "TS", lit: true },
      { label: "LOG", lit: false },
      { label: "DB", lit: false },
      { label: "API", lit: false },
      { label: "ML", lit: true },
      { label: "CV", lit: false },
      { label: "IOT", lit: false },
      { label: "VIZ", lit: true },
      { label: "OPS", lit: false },
      { label: "QA", lit: false },
    ];
    return (
      <div className="relative flex-1 min-h-[185px] grid place-items-center overflow-hidden p-6">
        <div
          className="grid grid-cols-6 gap-2.5 sm:gap-3.5 w-full max-w-[360px] opacity-45 group-hover:opacity-85 transition-opacity duration-300"
          aria-hidden="true"
        >
          {glyphs.map((g) => (
            <span
              key={g.label}
              className={`h-[30px] rounded-md border grid place-items-center font-mono text-xs transition-colors duration-200 ${
                g.lit
                  ? "border-white/15 text-ink-secondary group-hover:border-accent/45 group-hover:text-accent"
                  : "border-white/15 text-ink-secondary"
              }`}
            >
              {g.label}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-1 min-h-[185px] grid place-items-center overflow-hidden p-6 art-drafting">
      <div
        className="flex flex-wrap items-center justify-center gap-2.5"
        aria-hidden="true"
      >
        <span className="px-3.5 py-2 rounded-lg border border-white/15 bg-elevated font-mono text-xs text-ink-secondary">
          Next.js
        </span>
        <span className="px-3.5 py-2 rounded-lg border border-white/15 group-hover:border-accent bg-elevated font-mono text-xs text-ink-secondary group-hover:text-accent transition-colors">
          Payload CMS
        </span>
        <span className="px-3.5 py-2 rounded-lg border border-white/15 bg-elevated font-mono text-xs text-ink-secondary">
          PostgreSQL
        </span>
        <span className="px-3.5 py-2 rounded-lg border border-white/15 bg-elevated font-mono text-xs text-ink-secondary">
          Docker
        </span>
      </div>
    </div>
  );
}

export default function ServicesGrid({ items }: { items: ServiceCard[] }) {
  return (
    <Container id="services-section" className="py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-[clamp(1.65rem,3.6vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-white max-w-[24ch]">
            Systems that I{" "}
            <svg
              className="inline-block align-[-0.14em] w-[0.86em] h-[0.86em] mx-0.5 text-accent"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M12 20.5s-7.5-4.4-9.2-9.2C1.6 7.8 4.1 4.5 7.5 4.5c2 0 3.5 1.1 4.5 2.6 1-1.5 2.5-2.6 4.5-2.6 3.4 0 5.9 3.3 4.7 6.8-1.7 4.8-9.2 9.2-9.2 9.2Z" />
            </svg>{" "}
            care about and{" "}
            <svg
              className="inline-block align-[-0.14em] w-[0.86em] h-[0.86em] mx-0.5 text-accent"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z" strokeLinejoin="round" />
            </svg>{" "}
            build with.
          </h2>
          <p className="mt-3.5 max-w-[50ch] text-ink-secondary text-[0.98rem] leading-relaxed">
            Practical data science, edge computer vision, and full-stack software engagements delivered with clean code, reproducible models, and clear documentation.
          </p>
        </div>

        <Link
          href="/services"
          className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-elevated hover:bg-surface-hover text-ink text-sm font-medium border border-line hover:border-line-strong transition-colors"
        >
          View All Services
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-9">
        {items.map((service, idx) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group relative flex flex-col justify-between min-h-[290px] rounded-2xl border border-line hover:border-line-strong bg-surface hover:bg-[#09090b] overflow-hidden text-left transition-colors duration-300"
          >
            <ServiceArt slug={service.slug} index={idx} />
            <div className="px-6 pb-5 pt-2 relative z-10 bg-gradient-to-b from-transparent to-surface">
              <h3 className="text-base font-semibold text-white tracking-[-0.015em]">
                {service.title}
              </h3>
              <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                {service.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
