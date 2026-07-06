import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { Faq } from "@/components/Faq";
import { PostBody } from "@/components/PostBody";
import { CTA } from "@/components/CTA";
import { posts, getPost, getRelated, slugify } from "@/lib/blog";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const toc = post.body
    .filter((b) => b.type === "h2")
    .map((b) => ({ label: (b as { text: string }).text }));
  const related = getRelated(post);
  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hello ${site.name}, I read your guide on "${post.title}" and I'd like help.`,
  )}`;

  return (
    <article>
      {/* Hero */}
      <header className="relative overflow-hidden bg-navy-950">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-50" />
        <div
          className="pointer-events-none absolute -right-16 -top-10 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl"
          aria-hidden
        />
        <Container className="relative py-14 lg:py-16">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-navy-300">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="text-navy-500">/</span>
            <Link href="/blog" className="hover:text-white">
              Blog
            </Link>
            <span className="text-navy-500">/</span>
            <span className="line-clamp-1 text-navy-100">{post.title}</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-500/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-gold-400">
              {post.category}
            </span>
            <h1 className="mt-5 text-3xl font-bold leading-[1.15] tracking-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-navy-200">
              <span className="inline-flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-xs font-bold text-gold-400">
                  {post.author
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                By {post.author}
              </span>
              <span className="inline-flex items-center gap-2">
                <Icon name="calendar" className="h-4 w-4 text-navy-400" />
                {formatDate(post.date)}
              </span>
              <span className="inline-flex items-center gap-2">
                <Icon name="clock" className="h-4 w-4 text-navy-400" />
                {post.readingMins} min read
              </span>
            </div>
          </div>
        </Container>
      </header>

      {/* Body + sidebar */}
      <section className="bg-white py-14">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
            {/* Main */}
            <div className="min-w-0">
              <PostBody blocks={post.body} />

              {/* People also asked */}
              <div className="mt-16">
                <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                  People also asked
                </h2>
                <div className="mt-6">
                  <Faq items={post.faqs} />
                </div>
              </div>

              {/* Share */}
              <div className="mt-12 flex items-center gap-4 border-t border-navy-100 pt-8">
                <span className="text-sm font-semibold text-navy-900">
                  Found this helpful? Share it
                </span>
                <div className="flex gap-2">
                  {[
                    {
                      label: "WhatsApp",
                      href: `https://wa.me/?text=${encodeURIComponent(
                        `${post.title} — ${site.url}/blog/${post.slug}`,
                      )}`,
                    },
                    {
                      label: "X",
                      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                        post.title,
                      )}&url=${encodeURIComponent(`${site.url}/blog/${post.slug}`)}`,
                    },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-navy-200 px-4 py-1.5 text-xs font-semibold text-navy-700 transition-colors hover:border-navy-800 hover:bg-navy-50"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="space-y-6">
                {/* Table of contents */}
                {toc.length > 0 && (
                  <div className="rounded-2xl border border-navy-100 bg-white p-6">
                    <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-navy-900">
                      In this article
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {toc.map((t) => (
                        <li key={t.label}>
                          <a
                            href={`#${slugify(t.label)}`}
                            className="block text-sm leading-snug text-gray-500 transition-colors hover:text-navy-800"
                          >
                            {t.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Quick insights */}
                <div className="rounded-2xl border border-navy-100 bg-navy-50 p-6">
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-navy-900">
                    Quick insights
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {post.quickInsights.map((q) => (
                      <li key={q} className="flex items-start gap-2.5">
                        <Icon
                          name="check"
                          className="mt-0.5 h-4 w-4 shrink-0 text-navy-600"
                        />
                        <span className="text-sm leading-snug text-navy-800">
                          {q}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Expert CTA card */}
                <div className="rounded-2xl bg-navy-950 p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-500 text-navy-950">
                      <Icon name="shield" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">
                        Talk to an expert
                      </p>
                      <p className="text-xs text-navy-300">
                        Accredited CAC agent
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/60">
                    Get personalised help with your registration or compliance —
                    no obligation.
                  </p>
                  <a
                    href={waHref}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
                  >
                    <Icon name="whatsapp" className="h-5 w-5" />
                    Chat on WhatsApp
                  </a>
                  <Link
                    href="/get-started"
                    className="mt-2.5 inline-flex w-full items-center justify-center rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Get a free quote
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Related guides */}
      {related.length > 0 && (
        <section className="border-t border-navy-100 bg-navy-50 py-16">
          <Container>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Related guides
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group flex flex-col rounded-2xl border border-navy-100 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy-900/5"
                >
                  <span className="text-3xl">{r.emoji}</span>
                  <span className="mt-4 text-[11px] font-bold uppercase tracking-wider text-gold-600">
                    {r.category}
                  </span>
                  <h3 className="mt-1 font-bold leading-snug text-navy-900 group-hover:text-navy-700">
                    {r.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500">
                    {r.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">
                    Read guide
                    <Icon
                      name="arrowRight"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTA />
    </article>
  );
}
