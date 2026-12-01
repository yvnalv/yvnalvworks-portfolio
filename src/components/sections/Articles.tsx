import Image from "next/image";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { getPublished } from "@/lib/content";
import type { Article } from "@/payload-types";

export default async function ArticlesSection() {
  const articles = await getPublished<Article>("articles", {
    sort: "-publishedAt",
    limit: 3,
  });

  if (articles.length === 0) return null;

  return (
    <Container className="pt-20">
      <div className="mb-10">
        <span className="text-gray-400 uppercase tracking-widest text-sm font-semibold">
          Articles
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
          Recent Writings
        </h2>
        <p className="text-gray-400">
          Insights and case studies from our projects, research, and client work.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => {
          const cover =
            article.coverImage && typeof article.coverImage !== "number"
              ? article.coverImage
              : null;

          return (
            <div
              key={article.slug}
              className="group bg-surface border border-border-subtle rounded-sm overflow-hidden shadow hover:shadow-[#c1ff72] hover:scale-[1.02] transition duration-200 flex flex-col"
            >
              {cover?.url && (
                <div className="relative w-full h-48">
                  <Image
                    src={cover.url}
                    alt={cover.alt || article.title}
                    fill
                    className="object-cover group-hover:opacity-90 transition"
                  />
                </div>
              )}
              <div className="p-5 flex flex-col gap-2 flex-grow">
                <h3 className="text-white font-semibold text-lg group-hover:text-[#c1ff72] transition">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-400">{article.description}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {(article.tags ?? []).map((t) => (
                    <span
                      key={t.id ?? t.tag}
                      className="text-xs font-medium text-[#c1ff72] bg-surface-subtle px-2 py-1 rounded-sm"
                    >
                      {t.tag}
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
          );
        })}
      </div>
    </Container>
  );
}
