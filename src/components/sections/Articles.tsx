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

  const isSingle = articles.length === 1;

  return (
    <Container id="writing-section" className="py-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-[clamp(1.65rem,3.6vw,2.5rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-white">
            Technical writing.
          </h2>
          <p className="mt-3.5 max-w-[52ch] text-ink-secondary text-[0.98rem] leading-relaxed">
            Notes on time-series forecasting, edge vision pipelines, and applied engineering from real projects.
          </p>
        </div>
        <Link
          href="/articles"
          className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-elevated hover:bg-surface-hover text-ink text-sm font-medium border border-line hover:border-line-strong transition-colors"
        >
          All Articles
        </Link>
      </div>

      {isSingle ? (
        (() => {
          const article = articles[0];
          const cover =
            article.coverImage && typeof article.coverImage !== "number"
              ? article.coverImage
              : null;

          return (
            <Link
              href={`/articles/${article.slug}`}
              className="group bezel-card bezel-tint-silver mt-7 grid grid-cols-1 md:grid-cols-[340px_minmax(0,1fr)] gap-4 p-2.5 sm:p-3 rounded-[20px] overflow-hidden"
            >
              {cover?.url && (
                <div className="relative w-full aspect-[16/10] md:aspect-auto md:h-full rounded-xl overflow-hidden bg-surface border border-white/[0.08]">
                  <Image
                    src={cover.url}
                    alt={cover.alt || article.title}
                    width={800}
                    height={500}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="px-3 py-3 sm:px-4 sm:py-4 flex flex-col justify-between gap-4">
                <div className="grid gap-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-accent">
                      Published Article
                    </span>
                    <span className="font-mono text-xs text-ink-muted truncate">
                      /articles/{article.slug}
                    </span>
                  </div>
                  <h3 className="text-[1.35rem] font-semibold text-white group-hover:text-accent transition-colors tracking-[-0.025em] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-ink-secondary text-[0.94rem] leading-relaxed">
                    {article.description}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(article.tags ?? []).map((t) => (
                      <span
                        key={t.id ?? t.tag}
                        className="font-mono text-xs px-2 py-1 rounded-[5px] border border-line bg-elevated text-ink-secondary"
                      >
                        {t.tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center justify-center min-h-[40px] px-4 rounded-lg bg-elevated group-hover:bg-surface-hover border border-line group-hover:border-line-strong text-sm font-medium text-ink transition-colors">
                    Read Article
                  </span>
                </div>
              </div>
            </Link>
          );
        })()
      ) : (
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((article, idx) => {
            const cover =
              article.coverImage && typeof article.coverImage !== "number"
                ? article.coverImage
                : null;
            const tints = ["bezel-tint-silver", "bezel-tint-lime", "bezel-tint-cyan"];
            const tint = tints[idx % tints.length];

            return (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className={`group bezel-card ${tint} p-2.5 pb-4 rounded-[20px] overflow-hidden flex flex-col`}
              >
                {cover?.url && (
                  <div className="relative w-full aspect-[16/9] rounded-xl bg-surface border border-white/[0.08] overflow-hidden">
                    <Image
                      src={cover.url}
                      alt={cover.alt || article.title}
                      width={800}
                      height={450}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                )}
                <div className="pt-3.5 px-2 flex flex-col gap-2.5 flex-grow">
                  <h3 className="text-white font-semibold text-base group-hover:text-accent transition-colors tracking-[-0.015em] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {article.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                    {(article.tags ?? []).map((t) => (
                      <span
                        key={t.id ?? t.tag}
                        className="font-mono text-xs px-2 py-1 rounded-[5px] border border-line bg-elevated text-ink-secondary"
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
      )}
    </Container>
  );
}
