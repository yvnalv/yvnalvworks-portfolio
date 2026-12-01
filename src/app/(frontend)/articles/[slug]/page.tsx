// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import Container from "@/components/layout/Container";
import RichText from "@/components/RichText";
import { getBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import type { Article } from "@/payload-types";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getBySlug<Article>("articles", slug);
  if (!article) return {};

  return buildMetadata({
    title: article.title,
    description: article.description,
    image: article.coverImage,
    seo: article.seo,
  });
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getBySlug<Article>("articles", slug);

  if (!article) return notFound();

  const cover =
    article.coverImage && typeof article.coverImage !== "number"
      ? article.coverImage
      : null;

  return (
    <Container className="py-14 md:py-24">
      <article className="max-w-3xl mx-auto">
        <header className="mb-10">
          <div className="mb-5">
            <Link
              href="/articles"
              className="inline-flex items-center min-h-[38px] px-3.5 rounded-lg bg-elevated hover:bg-surface-hover border border-line hover:border-line-strong text-sm text-ink transition-colors"
            >
              All Articles
            </Link>
          </div>

          <h1 className="text-[clamp(2rem,4.6vw,3.1rem)] font-semibold tracking-[-0.04em] leading-[1.12] text-white mb-4">
            {article.title}
          </h1>
          <p className="text-ink-secondary text-lg leading-relaxed">
            {article.description}
          </p>

          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-6">
              {article.tags.map((t) => (
                <span
                  key={t.id ?? t.tag}
                  className="font-mono text-xs px-2.5 py-1 rounded-[5px] border border-line bg-elevated text-ink-secondary"
                >
                  {t.tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {cover?.url && (
          <div className="bezel-card-static bezel-tint-silver p-2.5 rounded-[20px] mb-10">
            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-surface border border-white/[0.08]">
              <Image
                src={cover.url}
                alt={cover.alt || article.title}
                width={1200}
                height={675}
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        <RichText data={article.content} />
      </article>
    </Container>
  );
}
