import Link from "next/link";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#121212] text-gray-400 py-10 mt-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Logo or Name */}
        <div className="text-sm font-semibold text-white">
          © {new Date().getFullYear()} yvnalvworks
        </div>

        {/* Center: Navigation */}
        <nav className="flex gap-6 text-sm">
          <Link href="/" className="hover:text-[#c1ff72] transition">Home</Link>
          <Link href="/projects" className="hover:text-[#c1ff72] transition">Projects</Link>
          <Link href="/#services" className="hover:text-[#c1ff72] transition">Services</Link>
          <Link href="/#contact" className="hover:text-[#c1ff72] transition">Contact</Link>
        </nav>

        {/* Right: Social Icons */}
        <div className="flex gap-4 text-xl">
          <a href="https://github.com/" target="_blank" className="hover:text-[#c1ff72] transition" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/" target="_blank" className="hover:text-[#c1ff72] transition" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="https://instagram.com/" target="_blank" className="hover:text-[#c1ff72] transition" aria-label="Instagram">
            <FaInstagram />
          </a>
        </div>
      </div>
    </footer>
  );
}
