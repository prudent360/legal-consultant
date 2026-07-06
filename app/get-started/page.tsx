import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { EnquiryForm } from "@/components/EnquiryForm";
import { process } from "@/lib/content";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get Started",
  description:
    "Request a free, fixed quote for CAC registration, annual returns, trademark or compliance services. Fast, remote and transparent.",
};

export default async function GetStartedPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const selected = service ? getService(service) : undefined;

  return (
    <>
      <PageHero
        eyebrow="Get started"
        title={
          selected
            ? `Request: ${selected.title}`
            : "Get your free quote in minutes"
        }
        intro={
          selected
            ? selected.tagline
            : "Share a few details and our team will send a clear, fixed quote with the full timeline. No obligation."
        }
        crumbs={[{ label: "Home", href: "/" }, { label: "Get started" }]}
      />

      <section className="bg-white py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            {/* Form */}
            <div className="order-2 rounded-2xl border border-navy-100 bg-white p-6 shadow-lg shadow-navy-900/5 sm:p-8 lg:order-1">
              <EnquiryForm defaultService={selected?.slug ?? ""} />
            </div>

            {/* Aside: reassurance + steps */}
            <div className="order-1 lg:order-2">
              <div className="rounded-2xl border border-navy-100 bg-navy-900 p-7 text-white">
                <h2 className="font-serif text-xl font-semibold">
                  What happens next
                </h2>
                <ol className="mt-5 space-y-5">
                  {process.map((p) => (
                    <li key={p.step} className="flex gap-4">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-sm font-semibold text-gold-400">
                        {p.step}
                      </span>
                      <div>
                        <p className="font-medium text-white">{p.title}</p>
                        <p className="mt-0.5 text-sm text-navy-200">{p.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-4 rounded-2xl border border-navy-100 bg-paper p-6">
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {[
                    "No office visits",
                    "Fixed pricing",
                    "Fast turnaround",
                    "Dedicated support",
                  ].map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-2 text-sm font-medium text-navy-700"
                    >
                      <Icon name="check" className="h-4 w-4 text-navy-600" />
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 border-t border-navy-100 pt-5">
                  <p className="text-sm text-navy-600">Prefer to talk now?</p>
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="mt-1 inline-flex items-center gap-2 font-semibold text-navy-900 hover:text-navy-700"
                  >
                    <Icon name="phone" className="h-4 w-4 text-gold-600" />
                    {site.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
