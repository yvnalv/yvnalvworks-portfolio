// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

import Link from "next/link";
import Container from "@/components/layout/Container";
import ArticlesBrowser, {
  type ArticleCardItem,
} from "@/components/articles/ArticlesBrowser";
import { getPublished } from "@/lib/content";
import { getSiteSettings } from "@/lib/settings";
import type { Article } from "@/payload-types";

export default async function ArticlesPage() {
  const articles = await getPublished<Article>("articles", {
    sort: "-publishedAt",
  });
  const { contactEmail } = await getSiteSettings();

  const items: ArticleCardItem[] = articles.map((a) => {
    const cover =
      a.coverImage && typeof a.coverImage !== "number" ? a.coverImage : null;
    return {
      slug: a.slug,
      title: a.title,
      description: a.description,
      image: cover?.url ?? null,
      tags: (a.tags ?? []).map((t) => t.tag),
    };
  });

  const subject = "Article Inquiry";
  const body =
    "Hi Yovan,%0D%0A%0D%0A" +
    "I read your article and would like to ask about:%0D%0A%0D%0A" +
    "Article title:%0D%0A" +
    "My question:%0D%0A%0D%0A" +
    "Thanks!";

  return (
    <Container className="py-16 md:py-24">
      <div className="max-w-3xl mb-10">
        <span className="font-mono text-xs text-ink-muted">
          Articles / Technical Writing
        </span>
        <h1 className="text-[clamp(2rem,4.6vw,3.3rem)] font-semibold tracking-[-0.04em] leading-[1.1] text-white mt-2 mb-4">
          Insights &amp; case studies.
        </h1>
        <p className="text-ink-secondary leading-relaxed text-[0.98rem]">
          Write-ups on real projects, practical engineering decisions, and lessons learned while building data, AI, and software systems.
        </p>

        <div className="flex flex-wrap gap-3 mt-7">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-sm font-semibold transition-colors"
          >
            View Projects
          </Link>
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${body}`}
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-elevated hover:bg-surface-hover text-ink text-sm font-medium border border-line hover:border-line-strong transition-colors"
          >
            Ask via Email
          </a>
        </div>
      </div>

      <ArticlesBrowser items={items} />

      <section className="mt-14">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white mb-2">
            Want a write-up for your project?
          </h2>
          <p className="text-ink-secondary leading-relaxed mb-5">
            If you need a clear technical case study, report, or documentation that explains your system clearly, I can help.
          </p>

          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent(
              "Request - Technical Write-up",
            )}&body=${encodeURIComponent(
              "Hi Yovan,\n\nI’d like help writing a technical case study or documentation.\n\nTopic:\nAudience:\nExpected format:\nTimeline:\n\nThanks!",
            )}`}
            className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-sm font-semibold transition-colors"
          >
            Email Me
          </a>
        </div>
      </section>
    </Container>
  );
}
