import Link from "next/link";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import ReplayIntroButton from "@/components/layout/ReplayIntroButton";
import { getSiteSettings } from "@/lib/settings";

export default async function Footer() {
  const { socials } = await getSiteSettings();

  return (
    <footer className="bg-surface text-foreground-secondary py-10 mt-12 border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Logo or Name */}
        <div className="text-sm font-semibold text-white">
          © {new Date().getFullYear()} yvnalvworks
        </div>

        {/* Center: Navigation */}
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
          <Link href="/" className="hover:text-[#c1ff72] transition">Home</Link>
          <Link href="/projects" className="hover:text-[#c1ff72] transition">Projects</Link>
          <Link href="/services" className="hover:text-[#c1ff72] transition">Services</Link>
          <Link href="/contact" className="hover:text-[#c1ff72] transition">Contact</Link>
          <ReplayIntroButton />
        </nav>

        {/* Right: Social Icons */}
        <div className="flex gap-4 text-xl">
          {socials.github && (
            <a href={socials.github} target="_blank" className="hover:text-[#c1ff72] transition" aria-label="GitHub">
              <FaGithub />
            </a>
          )}
          {socials.linkedin && (
            <a href={socials.linkedin} target="_blank" className="hover:text-[#c1ff72] transition" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          )}
          {socials.instagram && (
            <a href={socials.instagram} target="_blank" className="hover:text-[#c1ff72] transition" aria-label="Instagram">
              <FaInstagram />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
