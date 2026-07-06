import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { CTA } from "@/components/CTA";
import { posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog & Guides",
  description:
    "Practical guides on CAC registration, annual returns, tax clearance, trademarks and staying compliant in Nigeria.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow="Blog & Guides"
        title="Clear guides on registering and running a business in Nigeria"
        intro="Practical, up-to-date articles on CAC registration, tax, compliance and intellectual property — written by our team."
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <section className="bg-white py-16">
        <Container>
          {/* Featured */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid overflow-hidden rounded-3xl border border-navy-100 transition-all hover:shadow-xl hover:shadow-navy-900/5 lg:grid-cols-2"
          >
            <div className="flex items-center justify-center bg-navy-950 p-12">
              <span className="text-7xl">{featured.emoji}</span>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
                <span className="text-gold-600">{featured.category}</span>
                <span className="text-navy-200">•</span>
                <span className="text-gray-400">
                  {featured.readingMins} min read
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-bold leading-tight text-navy-900 sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 leading-relaxed text-gray-500">
                {featured.excerpt}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800">
                Read the guide
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>

          {/* Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-navy-100 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy-900/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{post.emoji}</span>
                  <span className="text-xs text-gray-400">
                    {formatDate(post.date)}
                  </span>
                </div>
                <span className="mt-4 text-[11px] font-bold uppercase tracking-wider text-gold-600">
                  {post.category}
                </span>
                <h3 className="mt-1 font-bold leading-snug text-navy-900 group-hover:text-navy-700">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500">
                  {post.excerpt}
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

      <CTA />
    </>
  );
}
