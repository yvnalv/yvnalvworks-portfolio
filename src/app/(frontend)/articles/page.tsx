// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

import Link from "next/link";
import Container from "@/components/layout/Container";
import ArticlesBrowser, {
  type ArticleCardItem,
} from "@/components/articles/ArticlesBrowser";
import { getPublished } from "@/lib/content";
import type { Article } from "@/payload-types";

// TODO(M3): move to the `site-settings` global — the site currently has two
// different contact addresses hard-coded across pages.
const EMAIL = "yvnalvworks@gmail.com";

export default async function ArticlesPage() {
  const articles = await getPublished<Article>("articles", {
    sort: "-publishedAt",
  });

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

      <ArticlesBrowser items={items} />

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
              "Request - Technical Write-up",
            )}&body=${encodeURIComponent(
              "Hi Yovan,\n\nI’d like help writing a technical case study or documentation.\n\nTopic:\nAudience:\nExpected format:\nTimeline:\n\nThanks!",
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
