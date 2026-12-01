"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  // { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "Resume", href: "/resume" },
  { name: "Articles", href: "/articles" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-6 left-1/2 z-50 -translate-x-1/2">
      <div className="backdrop-blur-md bg-surface/80 border border-border-subtle rounded-xl shadow-lg px-6 py-3 flex items-center justify-between w-[90vw] max-w-2xs sm:max-w-2xl md:max-w-2xl">
        {/* Logo */}
        <Link href="/" className="text-lg font-semibold">
          yvnalv<span className="text-[#c1ff72]">works</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden sm:flex gap-6 ml-auto">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm transition ${
                pathname === item.href
                  ? "font-medium"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden text-zinc-300 ml-auto"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2"
            viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown (under the navbar box) */}
      {isOpen && (
        <div className="sm:hidden mt-2 w-[90vw] max-w-3xl mx-auto bg-surface/95 border border-border-subtle rounded-xl py-2 px-4 backdrop-blur-md shadow-lg">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`block py-2 text-sm ${
                pathname === item.href
                  ? "text-white font-medium"
                  : "text-zinc-400 hover:text-white"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
