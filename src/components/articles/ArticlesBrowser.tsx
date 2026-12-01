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
      {/* Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div className="w-full sm:max-w-md">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full bg-surface border border-border-subtle text-foreground placeholder:text-foreground-muted rounded-sm px-4 py-3 outline-none focus:border-[#c1ff72] transition"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {allTags.slice(0, 10).map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`text-xs font-medium px-3 py-2 rounded-sm border transition ${
                activeTag === tag
                  ? "bg-[#c1ff72] text-black border-[#c1ff72]"
                  : "bg-surface text-foreground-secondary border-border-subtle hover:border-[#c1ff72]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section>
        {filtered.length === 0 ? (
          <div className="bg-surface border border-border-subtle rounded-sm px-6 py-8">
            <p className="text-foreground-secondary">
              No articles found. Try a different keyword or tag.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <div
                key={article.slug}
                className="group bg-surface border border-border-subtle rounded-sm overflow-hidden shadow hover:shadow-[#c1ff72] hover:scale-[1.02] transition duration-200 flex flex-col"
              >
                {article.image && (
                  <div className="relative w-full h-48">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:opacity-90 transition"
                    />
                  </div>
                )}

                <div className="p-5 flex flex-col gap-2 flex-grow">
                  <h3 className="text-white font-semibold text-lg group-hover:text-[#c1ff72] transition">
                    {article.title}
                  </h3>

                  <p className="text-sm text-foreground-secondary">{article.description}</p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-[#c1ff72] bg-surface-subtle px-2 py-1 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-3">
                    <Link
                      href={`/articles/${article.slug}`}
                      className="inline-block text-sm text-[#c1ff72] hover:text-white font-medium"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
