import type { Metadata } from "next";
import { Container, Button, SectionHeading } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { CTA } from "@/components/CTA";
import { stats, whyUs } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Avi Legal is a modern business-services firm helping founders register, protect and grow their companies across Nigeria.",
};

const values = [
  {
    icon: "scale",
    title: "Integrity first",
    body: "We give honest advice and transparent pricing — even when it means recommending the simpler, cheaper option.",
  },
  {
    icon: "clock",
    title: "Move fast",
    body: "We respect your time. Clear timelines, prompt updates and quick turnarounds on every engagement.",
  },
  {
    icon: "shield",
    title: "Do it properly",
    body: "Every filing is done right the first time, so your records hold up when it matters most.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Your business's legal foundation, built by people who care"
        intro={`${site.name} exists to make registering, protecting and running a compliant business in Nigeria simple, affordable and completely stress-free.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Story */}
      <section className="bg-white py-16 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Our story"
                title="Built to remove the friction from doing business legally"
              />
              <div className="mt-6 space-y-4 text-navy-700">
                <p className="leading-relaxed">
                  Too many great businesses stall on paperwork — confusing
                  forms, endless queues, agents who disappear after collecting a
                  deposit, and hidden fees that appear halfway through.
                </p>
                <p className="leading-relaxed">
                  We started {site.name} to fix that. We pair genuine legal and
                  regulatory know-how with a modern, done-for-you process, so
                  founders can register a company, file annual returns or
                  protect a trademark without ever leaving their desk.
                </p>
                <p className="leading-relaxed">
                  Today we support entrepreneurs, SMEs, NGOs and startups across
                  Nigeria — from first registration to ongoing compliance and
                  intellectual property protection.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-navy-100 bg-paper p-6 text-center"
                >
                  <div className="font-serif text-3xl font-semibold text-navy-800">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs font-medium uppercase tracking-wide text-navy-500">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-paper py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="What we stand for"
            title="Our values"
            center
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-navy-100 bg-white p-7"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
                  <Icon name={v.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-serif text-lg font-semibold text-navy-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why us reused */}
      <section className="bg-white py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="The Avi Legal difference"
            title="Why clients choose to work with us"
            center
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-navy-100 bg-paper p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700 ring-1 ring-navy-100">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Button href="/services" variant="primary" withArrow>
              Explore our services
            </Button>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
