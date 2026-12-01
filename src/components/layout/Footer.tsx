import Link from "next/link";
import { getSiteSettings } from "@/lib/settings";
import ReplayIntroButton from "@/components/layout/ReplayIntroButton";

export default async function Footer() {
  const { socials } = await getSiteSettings();

  return (
    <footer className="border-t border-line-subtle mt-16 py-7 text-ink-muted text-[0.84rem]">
      <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-ink font-medium">
            © {new Date().getFullYear()} yvnalvworks
          </span>
          <span className="text-line-strong" aria-hidden="true">
            |
          </span>
          <Link href="/contact" className="text-ink-secondary hover:text-ink transition-colors">
            Contact
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <ReplayIntroButton />
          {socials.github && (
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center text-ink-secondary hover:text-ink transition-colors"
            >
              GitHub
            </a>
          )}
          {socials.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center text-ink-secondary hover:text-ink transition-colors"
            >
              LinkedIn
            </a>
          )}
          {socials.instagram && (
            <a
              href={socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center text-ink-secondary hover:text-ink transition-colors"
            >
              Instagram
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
