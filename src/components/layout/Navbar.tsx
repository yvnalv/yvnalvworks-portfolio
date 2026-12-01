"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "Articles", href: "/articles" },
  { name: "Resume", href: "/resume" },
] as const;

type NavbarProps = {
  profileImage?: string;
  brandAlt?: string;
  contactEmail?: string;
};

export default function Navbar({
  profileImage = "/profile2.png",
  brandAlt = "Yovan Alvianto",
  contactEmail = "yvnalvworks@gmail.com",
}: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-3 md:top-4 z-50 px-4 md:px-5 mt-3 md:mt-4 pointer-events-none">
      <div className="pointer-events-auto nav-raycast-surface w-full max-w-[1080px] h-[54px] md:h-[60px] mx-auto px-3.5 md:px-5 rounded-[14px] md:rounded-[16px] flex items-center justify-between gap-3 md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 min-h-[44px] text-[0.96rem] font-semibold tracking-[-0.025em] whitespace-nowrap shrink-0 justify-self-start"
        >
          <Image
            src={profileImage}
            alt={brandAlt}
            width={26}
            height={26}
            className="w-[26px] h-[26px] rounded-full object-cover border border-line shrink-0"
          />
          <span>
            yvnalv<span className="text-accent">works</span>
          </span>
        </Link>

        {/* Centered Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5 justify-self-center">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-3 py-2 min-h-[36px] inline-flex items-center text-sm rounded-lg transition-colors ${
                  active
                    ? "text-ink font-medium"
                    : "text-ink-secondary hover:text-ink hover:bg-white/[0.05]"
                }`}
              >
                {item.name}
                {active && (
                  <span
                    className="absolute left-3 right-3 bottom-1 h-[1.5px] bg-accent"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0 justify-self-end">
          <Link
            href="/contact"
            className={`hidden md:inline-flex items-center min-h-[36px] px-2.5 text-sm transition-colors ${
              isActive("/contact")
                ? "text-ink font-medium"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            Contact
          </Link>
          <a
            href={`mailto:${contactEmail}?subject=Project%20Inquiry`}
            className="hidden md:inline-flex items-center justify-center h-9 px-3.5 rounded-lg bg-accent hover:bg-accent-hover text-accent-ink text-[0.84rem] font-semibold transition-colors"
          >
            Email Me
          </a>

          {/* Labeled mobile Menu button (44px touch target) */}
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg border border-line bg-white/[0.04] text-ink text-[0.84rem] font-medium hover:border-line-strong transition-colors"
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {isOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden pointer-events-auto w-full max-w-[1080px] mx-auto mt-2 p-2 rounded-[14px] bg-elevated border border-line shadow-[0_20px_48px_rgba(0,0,0,0.72)] grid gap-1"
        >
          {navItems.map((item, idx) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between min-h-[44px] px-3.5 rounded-lg text-[0.94rem] transition-colors ${
                  active
                    ? "bg-surface-hover text-ink font-medium"
                    : "text-ink-secondary hover:bg-surface-hover hover:text-ink"
                }`}
              >
                <span>{item.name}</span>
                <span className="font-mono text-xs text-ink-muted">
                  0{idx + 1}
                </span>
              </Link>
            );
          })}
          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            onClick={() => setIsOpen(false)}
            className={`flex items-center justify-between min-h-[44px] px-3.5 rounded-lg text-[0.94rem] transition-colors ${
              isActive("/contact")
                ? "bg-surface-hover text-ink font-medium"
                : "text-ink-secondary hover:bg-surface-hover hover:text-ink"
            }`}
          >
            <span>Contact</span>
            <span className="font-mono text-xs text-ink-muted">06</span>
          </Link>
          <a
            href={`mailto:${contactEmail}?subject=Project%20Inquiry`}
            className="mt-1 min-h-[44px] rounded-lg bg-accent hover:bg-accent-hover text-accent-ink font-semibold text-sm flex items-center justify-center transition-colors"
          >
            Email Me
          </a>
        </nav>
      )}
    </header>
  );
}
