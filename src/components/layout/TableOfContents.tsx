"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/toc";

type TableOfContentsProps = {
  items: TocItem[];
  title?: string;
};

export default function TableOfContents({
  items,
  title = "On this page",
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-96px 0px -65% 0px",
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      if (window.scrollY < 140) {
        setActiveId(items[0].id);
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId(items[items.length - 1].id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <>
      {/* Mobile / tablet collapsible TOC */}
      <details className="lg:hidden vercel-card rounded-2xl px-4 py-3 mb-8 group">
        <summary className="flex items-center justify-between list-none cursor-pointer select-none">
          <span className="font-mono text-xs uppercase tracking-wider text-foreground-muted">
            {title}
          </span>
          <span className="font-mono text-xs text-foreground-muted group-open:rotate-180 transition-transform">
            ▾
          </span>
        </summary>
        <ul className="mt-3 pt-2.5 border-t border-white/[0.08] space-y-1">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`block py-1.5 text-sm transition-colors ${
                    item.level === 3 ? "pl-4 text-[13px]" : ""
                  } ${
                    isActive
                      ? "text-[#c1ff72] font-medium"
                      : "text-foreground-secondary hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </details>

      {/* Desktop sticky side rail */}
      <aside
        className="hidden lg:block sticky top-28 self-start"
        aria-label={title}
      >
        <span className="font-mono text-xs uppercase tracking-wider text-foreground-muted">
          {title}
        </span>
        <ul className="mt-3 border-l border-white/[0.1] space-y-0.5">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`block py-1.5 -ml-px border-l-2 transition-colors leading-snug ${
                    item.level === 3 ? "pl-6 text-[13px]" : "pl-3.5 text-sm"
                  } ${
                    isActive
                      ? "border-[#c1ff72] text-white font-medium"
                      : "border-transparent text-foreground-muted hover:text-white hover:border-white/30"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}
