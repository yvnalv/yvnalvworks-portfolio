"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { articles } from "@/data/articles";

const EMAIL = "yvnalvworks@gmail.com";

export default function ArticlesPage() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>("All");

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    articles.forEach((a) => a.tags?.forEach((t) => tags.add(t)));
    return ["All", ...Array.from(tags).sort()];
  }, []);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();

    return articles.filter((a) => {
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        (a.description?.toLowerCase().includes(q) ?? false) ||
        (a.tags?.join(" ").toLowerCase().includes(q) ?? false);

      const matchesTag = activeTag === "All" || a.tags?.includes(activeTag);

      return matchesQuery && matchesTag;
    });
  }, [query, activeTag]);

  const subject = "Article Inquiry";
  const body =
    "Hi Yovan,%0D%0A%0D%0A" +
    "I read your article and would like to ask about:%0D%0A%0D%0A" +
    "Article title:%0D%0A" +
    "My question:%0D%0A%0D%0A" +
    "Thanks!";

  return (
    <Container className="py-30 md:py-40">
      {/* Header */}
      <div className="max-w-3xl mb-10">
        <span className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
          Articles
        </span>
        <h1 className="text-3xl md:text-5xl font-bold mt-2 mb-4">
          Insights & Case Studies
        </h1>
        <p className="text-gray-300 leading-relaxed">
          Short write-ups on real projects, practical engineering decisions,
          and lessons learned while building data, AI, and software systems.
        </p>

        <div className="flex flex-wrap gap-4 mt-6">
          <Link
            href="/projects"
            className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
          >
            View Projects
          </Link>
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`}
            className="inline-block border border-[#c1ff72] text-[#c1ff72] hover:bg-[#c1ff72] hover:text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
          >
            Ask via Email
          </a>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div className="w-full sm:max-w-md">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full bg-[#232325] border border-zinc-800 text-gray-200 placeholder:text-gray-500 rounded-sm px-4 py-3 outline-none focus:border-[#c1ff72] transition"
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
                  : "bg-[#232325] text-gray-300 border-zinc-800 hover:border-[#c1ff72]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <section>
        {filteredArticles.length === 0 ? (
          <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-8">
            <p className="text-gray-300">
              No articles found. Try a different keyword or tag.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, idx) => (
              <div
                key={idx}
                className="group bg-[#232325] rounded-sm overflow-hidden shadow hover:shadow-[#c1ff72] hover:scale-[1.02] transition duration-200 flex flex-col"
              >
                <div className="relative w-full h-48">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:opacity-90 transition"
                  />
                </div>

                <div className="p-5 flex flex-col gap-2 flex-grow">
                  <h3 className="text-white font-semibold text-lg group-hover:text-[#c1ff72] transition">
                    {article.title}
                  </h3>

                  <p className="text-sm text-gray-400">{article.description}</p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {article.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs font-medium text-[#c1ff72] bg-zinc-800 px-2 py-1 rounded-sm"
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

      {/* CTA */}
      <section className="mt-14">
        <div className="bg-[#232325] border border-zinc-800 rounded-sm px-6 py-6 shadow">
          <h2 className="text-2xl font-semibold mb-2">
            Want a write-up for your project?
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            If you need a clear technical case study, report, or documentation
            that explains your system in a professional way, I can help.
          </p>

          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(
              "Request - Technical Write-up"
            )}&body=${encodeURIComponent(
              "Hi Yovan,\n\nI’d like help writing a technical case study or documentation.\n\nTopic:\nAudience:\nExpected format:\nTimeline:\n\nThanks!"
            )}`}
            className="inline-block bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] shadow"
          >
            Email me
          </a>
        </div>
      </section>
    </Container>
  );
}
