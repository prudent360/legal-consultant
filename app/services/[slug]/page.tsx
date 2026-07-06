import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container, Button } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { CTA } from "@/components/CTA";
import { services, getService } from "@/lib/services";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.short,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter(
    (s) => s.slug !== service.slug && s.category === service.category,
  );
  const others = (related.length ? related : services.filter((s) => s.slug !== service.slug)).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        intro={service.tagline}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="bg-white py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
            {/* Main content */}
            <div>
              <div className="prose-none space-y-4">
                {service.overview.map((p, i) => (
                  <p
                    key={i}
                    className={`leading-relaxed text-navy-700 ${
                      i === 0 ? "text-lg" : ""
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>

              {/* What's included */}
              <div className="mt-10">
                <h2 className="font-serif text-2xl font-semibold text-navy-900">
                  What&apos;s included
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-navy-100 bg-paper p-4"
                    >
                      <Icon
                        name="check"
                        className="mt-0.5 h-5 w-5 shrink-0 text-navy-600"
                      />
                      <span className="text-sm text-navy-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ideal for */}
              <div className="mt-10">
                <h2 className="font-serif text-2xl font-semibold text-navy-900">
                  Ideal for
                </h2>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {service.idealFor.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-navy-200 bg-white px-4 py-2 text-sm text-navy-700"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Documents */}
              <div className="mt-10">
                <h2 className="font-serif text-2xl font-semibold text-navy-900">
                  What you&apos;ll need to provide
                </h2>
                <ol className="mt-5 space-y-3">
                  {service.documents.map((item, i) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-navy-800 text-xs font-semibold text-gold-400">
                        {i + 1}
                      </span>
                      <span className="pt-0.5 text-navy-700">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-lg shadow-navy-900/5">
                <div className="bg-navy-900 px-6 py-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                    {service.priceFrom ? "Starting from" : "Pricing"}
                  </p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-white">
                    {service.priceFrom ?? "By consultation"}
                  </p>
                </div>
                <div className="space-y-4 bg-white px-6 py-6">
                  <div className="flex items-center gap-3">
                    <Icon name="clock" className="h-5 w-5 text-navy-600" />
                    <div>
                      <p className="text-xs text-navy-500">Typical timeline</p>
                      <p className="text-sm font-medium text-navy-900">
                        {service.timeline}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Icon name="shield" className="h-5 w-5 text-navy-600" />
                    <div>
                      <p className="text-xs text-navy-500">Handled by</p>
                      <p className="text-sm font-medium text-navy-900">
                        CAC-accredited team
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2.5 pt-2">
                    <Button
                      href={`/get-started?service=${service.slug}`}
                      variant="gold"
                      withArrow
                      className="w-full"
                    >
                      Request this service
                    </Button>
                    <Button
                      href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                        `Hi Avi Legal, I'm interested in: ${service.title}`,
                      )}`}
                      variant="outline"
                      className="w-full"
                    >
                      Ask a question
                    </Button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Related */}
      {others.length > 0 && (
        <section className="border-t border-navy-100 bg-paper py-16">
          <Container>
            <h2 className="font-serif text-2xl font-semibold text-navy-900">
              Related services
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex flex-col rounded-2xl border border-navy-100 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-navy-900/5"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700 group-hover:bg-navy-800 group-hover:text-gold-400">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-navy-900">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy-600">{s.short}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTA />
    </>
  );
}
