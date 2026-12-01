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
        {articles.map((article, idx) => {
          const cover =
            article.coverImage && typeof article.coverImage !== "number"
              ? article.coverImage
              : null;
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
              {cover?.url && (
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-surface border border-white/[0.08]">
                  <Image
                    src={cover.url}
                    alt={cover.alt || article.title}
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
                  {(article.tags ?? []).map((t) => (
                    <span
                      key={t.id ?? t.tag}
                      className="text-xs font-medium text-[#c1ff72] bg-surface-subtle border border-white/[0.07] px-2 py-0.5 rounded-md"
                    >
                      {t.tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </Container>
  );
}
