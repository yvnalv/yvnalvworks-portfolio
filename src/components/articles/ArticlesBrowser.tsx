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
          <div className="vercel-card rounded-2xl px-6 py-8">
            <p className="text-foreground-secondary">
              No articles found. Try a different keyword or tag.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article, idx) => {
              const tints = [
                "vercel-bezel-silver",
                "vercel-bezel-lime",
                "vercel-bezel-cyan",
              ];
              const tint = tints[idx % tints.length];

              return (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  className={`group vercel-bezel ${tint} p-2.5 pb-4 rounded-[20px] overflow-hidden flex flex-col`}
                >
                  {article.image && (
                    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-surface border border-white/[0.08]">
                      <Image
                        src={article.image}
                        alt={article.title}
                        width={800}
                        height={450}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  <div className="pt-3.5 px-2 flex flex-col gap-2 flex-grow">
                    <h3 className="text-white font-semibold text-base tracking-[-0.015em] group-hover:text-[#c1ff72] transition-colors leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-sm text-foreground-secondary leading-relaxed">
                      {article.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-auto pt-3">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-[#c1ff72] bg-surface-subtle border border-white/[0.07] px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
