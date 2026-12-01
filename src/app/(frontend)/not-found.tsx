import Link from "next/link";
import Container from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container className="py-24 md:py-32">
      <div className="max-w-xl">
        <span className="font-mono text-xs text-ink-muted">404 / Not Found</span>
        <h1 className="text-[clamp(2rem,4.6vw,3.3rem)] font-semibold tracking-[-0.04em] text-white mt-2 mb-4">
          Page not found.
        </h1>
        <p className="text-ink-secondary leading-relaxed mb-8">
          The page you are looking for does not exist or may have moved. Try one of these instead.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-sm font-semibold transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-elevated hover:bg-surface-hover text-ink text-sm font-medium border border-line hover:border-line-strong transition-colors"
          >
            View Projects
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-elevated hover:bg-surface-hover text-ink text-sm font-medium border border-line hover:border-line-strong transition-colors"
          >
            Services
          </Link>
        </div>
      </div>
    </Container>
  );
}
