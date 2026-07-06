import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { EnquiryForm } from "@/components/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Avi Legal for CAC registration, annual returns, trademark and compliance services. Call, email or message us on WhatsApp.",
};

const channels = [
  {
    icon: "phone",
    label: "Call us",
    value: site.phone,
    href: `tel:${site.phoneHref}`,
  },
  {
    icon: "whatsapp",
    label: "WhatsApp",
    value: "Chat instantly",
    href: `https://wa.me/${site.whatsapp}`,
  },
  {
    icon: "mail",
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's get your business sorted"
        intro="Tell us what you need and we'll respond with a clear quote and timeline — usually within a few hours."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-white py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            {/* Left: contact details */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy-900">
                Reach us directly
              </h2>
              <p className="mt-3 text-navy-600">
                Prefer to talk? Use any of the channels below — we&apos;re
                available {site.hours}.
              </p>

              <div className="mt-8 space-y-3">
                {channels.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-paper p-5 transition-colors hover:border-navy-300 hover:bg-white"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-800 text-gold-400">
                      <Icon name={c.icon} className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block text-xs font-medium uppercase tracking-wide text-navy-500">
                        {c.label}
                      </span>
                      <span className="block font-semibold text-navy-900">
                        {c.value}
                      </span>
                    </span>
                    <Icon
                      name="arrowRight"
                      className="ml-auto h-5 w-5 text-navy-300 transition-transform group-hover:translate-x-1 group-hover:text-navy-600"
                    />
                  </a>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-navy-100 bg-paper p-5">
                <div className="flex items-center gap-3">
                  <Icon name="mapPin" className="h-5 w-5 text-navy-600" />
                  <span className="font-semibold text-navy-900">
                    {site.address}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <Icon name="clock" className="h-5 w-5 text-navy-600" />
                  <span className="text-navy-700">{site.hours}</span>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-lg shadow-navy-900/5 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-navy-900">
                Send an enquiry
              </h2>
              <p className="mt-2 text-sm text-navy-600">
                Fill in your details and we&apos;ll get right back to you.
              </p>
              <div className="mt-6">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
