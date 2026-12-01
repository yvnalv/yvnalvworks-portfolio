import Link from "next/link";
import Container from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container className="py-30 md:py-40">
      <div className="max-w-2xl">
        <span className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
          404
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
          Page not found
        </h1>
        <p className="text-gray-300 leading-relaxed mb-8">
          The page you’re looking for doesn’t exist or may have moved. Try one of
          these instead.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Go home
          </Link>
          <Link href="/projects" className="btn-secondary">
            View Projects
          </Link>
          <Link href="/services" className="btn-secondary">
            Services
          </Link>
        </div>
      </div>
    </Container>
  );
}
