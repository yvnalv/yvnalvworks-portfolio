// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";

import Container from "@/components/layout/Container";
import TableOfContents from "@/components/layout/TableOfContents";
import RichText from "@/components/RichText";
import { getBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { extractLexicalHeadings } from "@/lib/toc";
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

/**
 * One template for every article. The body is free-form rich text authored in
 * the CMS, so the layout never needs to change when you publish something new.
 */
export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getBySlug<Article>("articles", slug);

  if (!article) return notFound();

  const cover =
    article.coverImage && typeof article.coverImage !== "number"
      ? article.coverImage
      : null;

  const headings = extractLexicalHeadings(article.content);

  return (
    <Container className="py-30 md:py-40">
      <article className={headings.length > 0 ? "max-w-5xl mx-auto" : "max-w-3xl mx-auto"}>
        <header className="mb-10 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{article.title}</h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            {article.description}
          </p>

          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {article.tags.map((t) => (
                <span
                  key={t.id ?? t.tag}
                  className="text-xs font-medium text-[#c1ff72] bg-surface-subtle px-3 py-1 rounded-sm"
                >
                  {t.tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {cover?.url && (
          <div className="vercel-bezel-static vercel-bezel-silver p-2.5 rounded-[20px] mb-12">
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

        {headings.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-[210px_minmax(0,1fr)] gap-8 lg:gap-12">
            <TableOfContents items={headings} />
            <div className="min-w-0 max-w-3xl">
              <RichText data={article.content} />
            </div>
          </div>
        ) : (
          <RichText data={article.content} />
        )}
      </article>
    </Container>
  );
}
