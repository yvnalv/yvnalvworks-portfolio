"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type ArticleCardItem = {
  slug: string;
  title: string;
  description: string;
  image: string | null;
  tags: string[];
};

/** Search + tag filtering over the article list. Data comes from the CMS. */
export default function ArticlesBrowser({ items }: { items: ArticleCardItem[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>("All");

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    items.forEach((a) => a.tags.forEach((t) => tags.add(t)));
    return ["All", ...Array.from(tags).sort()];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return items.filter((a) => {
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.tags.join(" ").toLowerCase().includes(q);

      const matchesTag = activeTag === "All" || a.tags.includes(activeTag);

      return matchesQuery && matchesTag;
    });
  }, [items, query, activeTag]);

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div className="w-full sm:max-w-md">
          <label htmlFor="article-search" className="sr-only">
            Search articles
          </label>
          <input
            id="article-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full min-h-[44px] bg-surface border border-line text-ink placeholder:text-ink-muted rounded-xl px-4 py-2.5 text-sm focus:border-accent transition-colors"
          />
        </div>

        <div
          role="group"
          aria-label="Filter articles by tag"
          className="inline-flex flex-wrap gap-1 p-1.5 md:p-1 rounded-2xl md:rounded-full border border-line bg-surface max-w-full"
        >
          {allTags.slice(0, 10).map((tag) => {
            const active = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveTag(tag)}
                className={`min-h-[34px] px-3.5 rounded-full text-xs transition-colors ${
                  active
                    ? "bg-accent text-accent-ink font-semibold"
                    : "text-ink-secondary hover:text-white"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <section>
        {filtered.length === 0 ? (
          <div
            role="status"
            className="rounded-2xl border border-line bg-surface p-8 text-center flex flex-col items-center gap-3"
          >
            <p className="text-ink-secondary text-sm">
              No articles matched your search or tag filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveTag("All");
              }}
              className="min-h-[44px] px-5 rounded-lg bg-elevated hover:bg-surface-hover border border-line text-sm text-ink font-medium"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="group rounded-2xl border border-line hover:border-line-strong bg-surface overflow-hidden flex flex-col transition-colors"
              >
                {article.image && (
                  <div className="relative w-full aspect-[16/9] bg-elevated overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      width={800}
                      height={450}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="p-5 flex flex-col gap-2.5 flex-grow">
                  <h2 className="text-white font-semibold text-lg group-hover:text-accent transition-colors leading-snug">
                    {article.title}
                  </h2>

                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {article.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-auto pt-3">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2 py-1 rounded-[5px] border border-line bg-elevated text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
