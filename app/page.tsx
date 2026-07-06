import { Container, Button, SectionHeading } from "@/components/ui";
import { ServiceCard } from "@/components/ServiceCard";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { Requirements } from "@/components/Requirements";
import { stats, process as steps, whyUs, testimonials, faqs } from "@/lib/content";
import { featuredServices, services } from "@/lib/services";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-white">
      {/* ───────────────── Hero Section ───────────────── */}
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-navy-100 bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-navy-50 px-4 py-2 text-xs font-semibold tracking-wide text-navy-800 ring-1 ring-inset ring-navy-100">
                <Icon name="shield" className="h-3.5 w-3.5 text-navy-600" />
                <span>Accredited Corporate Consultants</span>
              </div>

              <h1 className="mt-8 text-4xl font-bold leading-[1.15] text-navy-950 sm:text-5xl md:text-6xl">
                Launch Your Business With Absolute{" "}
                <span className="text-navy-600">Confidence</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-gray-500 mx-auto lg:mx-0">
                {site.description}
              </p>

              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                <Button href="/get-started" variant="primary" withArrow>
                  Get Started Now
                </Button>
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
                  <Icon name="check" className="h-4 w-4 text-gold-500" />
                  <span>24-72h Processing</span>
                </div>
              </div>
            </div>

            {/* Hero Stats Card */}
            <div className="relative">
              <div className="relative rounded-xl border border-navy-100 bg-white p-8 shadow-lg shadow-navy-950/5">
                <div className="absolute -right-3 -top-3 rounded-full bg-gold-500 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-md">
                  Trusted
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  {stats.map((stat) => (
                    <div key={stat.label} className="border-t border-navy-50 pt-4">
                      <div className="font-serif text-3xl font-bold tracking-tight text-navy-900">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs font-medium uppercase tracking-wider text-gray-500">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Offset shadow */}
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl bg-navy-50 -z-10 border border-navy-100" />
            </div>
          </div>
        </Container>
      </section>

      {/* ───────────── Core Services Section ───────────── */}
      <section className="py-24 bg-navy-50">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl">
              Core Registration Services
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              We simplify the complex Nigerian corporate compliance process so you can focus on building your business.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      {/* ──────────── WhatsApp Inline CTA ──────────── */}
      <div className="py-12">
        <Container>
          <div className="rounded-3xl border border-navy-100 bg-navy-50 p-2 shadow-sm">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              className="group flex flex-col items-center justify-between gap-6 rounded-2xl bg-white p-6 transition-all hover:bg-gold-500 md:flex-row md:p-8"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600 transition-colors group-hover:bg-white/20 group-hover:text-navy-900">
                  <Icon name="whatsapp" className="h-6 w-6" />
                </span>
                <div>
                  <h4 className="font-black uppercase tracking-tight text-navy-900 group-hover:text-navy-900">
                    Not sure which service to pick?
                  </h4>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 group-hover:text-navy-900/60">
                    Instant WhatsApp Support
                  </p>
                </div>
              </div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-white transition-all group-hover:bg-white group-hover:text-navy-800">
                <Icon name="arrowRight" className="h-5 w-5" />
              </span>
            </a>
          </div>
        </Container>
      </div>

      {/* ──────── Streamlined Process (Vertical Timeline) ──────── */}
      <section className="py-24 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl">
              Streamlined Incorporation Process
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto font-medium">
              Our proprietary workflow ensures rapid processing and strict legal compliance from start to finish.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto timeline-line pl-4 md:pl-10">
            {steps.map((item) => (
              <div key={item.step} className="group relative mb-12 pl-12 last:mb-0">
                {/* Timeline dot */}
                <div className="absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-navy-600 bg-white shadow-sm transition-transform group-hover:scale-110">
                  <div className="h-2 w-2 rounded-full bg-navy-600" />
                </div>
                {/* Card */}
                <div className="rounded-xl border border-navy-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-navy-900">
                        <span className="mr-2 font-mono text-sm text-gray-400">{item.step}.</span>
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-500">{item.body}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button href="/get-started" variant="primary" withArrow>
              Begin Step 01
            </Button>
          </div>
        </Container>
      </section>

      {/* ──────────── Requirements Section ──────────── */}
      <Requirements />

      {/* ──────────── Pricing Comparison Table ──────────── */}
      <section className="py-24 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl">
              Transparent Registration Pricing
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto font-medium">
              Clear, all-inclusive professional fees. No hidden charges.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-hidden rounded-xl border border-navy-100 bg-white shadow-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy-800 text-white">
                  <th className="p-8 text-lg font-bold tracking-wide">Feature Inclusion</th>
                  <th className="p-8 border-l border-white/10">
                    <div className="text-gold-400 text-[11px] font-bold uppercase tracking-widest mb-2">Sole Proprietors</div>
                    <div className="text-2xl font-bold text-white mb-1">Business Name</div>
                    <div className="text-lg font-medium text-white/80">₦25,000</div>
                  </th>
                  <th className="p-8 border-l border-white/10 bg-navy-700">
                    <div className="text-gold-400 text-[11px] font-bold uppercase tracking-widest mb-2">Most Recommended</div>
                    <div className="text-2xl font-bold text-white mb-1">Company (LTD)</div>
                    <div className="text-lg font-medium text-white/80">₦75,000</div>
                  </th>
                  <th className="p-8 border-l border-white/10">
                    <div className="text-gold-400 text-[11px] font-bold uppercase tracking-widest mb-2">Foundations & Churches</div>
                    <div className="text-2xl font-bold text-white mb-1">NGO / Association</div>
                    <div className="text-lg font-medium text-white/80">₦180,000</div>
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-500">
                {[
                  "Certificate of Registration / Incorporation",
                  "Status Report / MemArt",
                  "Tax ID (TIN) Generation",
                  "Resolution Documents",
                  "Corporate Succession Rights",
                  "Free Compliance Advisory",
                ].map((feature, idx) => (
                  <tr key={feature} className="border-t border-navy-100 hover:bg-navy-50 transition-colors">
                    <td className="p-6 font-semibold text-navy-900 bg-navy-50/50">{feature}</td>
                    <td className="p-6 border-l border-navy-100 text-center">
                      <Icon name="check" className="mx-auto h-5 w-5 text-navy-300" />
                    </td>
                    <td className="p-6 border-l border-navy-100 text-center bg-navy-700/5">
                      <Icon name="check" className="mx-auto h-5 w-5 text-navy-600" />
                    </td>
                    <td className="p-6 border-l border-navy-100 text-center">
                      <Icon name="check" className="mx-auto h-5 w-5 text-navy-300" />
                    </td>
                  </tr>
                ))}
                {/* CTA Row */}
                <tr className="border-t border-navy-100">
                  <td className="p-6 bg-navy-50/50" />
                  <td className="p-6 border-l border-navy-100">
                    <a
                      href={`https://wa.me/${site.whatsapp}?text=Hello%2C%20I%20want%20to%20register%20a%20Business%20Name.`}
                      className="block rounded-lg border border-navy-200 bg-navy-50 py-3 text-center text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-100"
                    >
                      Select Business Name
                    </a>
                  </td>
                  <td className="p-6 border-l border-navy-100 bg-navy-700/5">
                    <a
                      href={`https://wa.me/${site.whatsapp}?text=Hello%2C%20I%20want%20to%20register%20a%20Limited%20Company.`}
                      className="block rounded-lg bg-navy-700 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                    >
                      Select Company (LTD)
                    </a>
                  </td>
                  <td className="p-6 border-l border-navy-100">
                    <a
                      href={`https://wa.me/${site.whatsapp}?text=Hello%2C%20I%20want%20to%20register%20an%20NGO.`}
                      className="block rounded-lg border border-navy-200 bg-navy-50 py-3 text-center text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-100"
                    >
                      Select NGO / Association
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Pricing Cards */}
          <div className="lg:hidden space-y-6">
            {[
              { name: "Business Name", price: "₦25,000", tag: "Sole Proprietors", recommended: false },
              { name: "Company (LTD)", price: "₦75,000", tag: "Most Recommended", recommended: true },
              { name: "NGO / Association", price: "₦180,000", tag: "Foundations & Churches", recommended: false },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl border bg-white p-8 shadow-sm ${
                  plan.recommended ? "border-navy-600 ring-2 ring-navy-600/20" : "border-navy-100"
                }`}
              >
                {plan.recommended && (
                  <div className="mb-4 inline-block rounded-full bg-navy-600/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-navy-600">
                    Most Recommended
                  </div>
                )}
                <h3 className="text-2xl font-bold text-navy-900">{plan.name}</h3>
                <p className="text-sm font-medium text-gray-500">{plan.tag}</p>
                <div className="mt-4 text-3xl font-bold text-navy-900">{plan.price}</div>
                <ul className="mt-6 space-y-3 border-t border-navy-100 pt-6">
                  {[
                    "Certificate of Registration",
                    "Status Report / MemArt",
                    "Tax ID (TIN) Generation",
                    "Resolution Documents",
                    "Free Compliance Advisory",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm font-medium text-gray-500">
                      <Icon name="check" className={`mt-0.5 h-4 w-4 shrink-0 ${plan.recommended ? "text-navy-600" : "text-gold-500"}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/${site.whatsapp}?text=Hello%2C%20I%20want%20to%20register%20a%20${encodeURIComponent(plan.name)}.`}
                  className={`mt-8 block rounded-lg py-3 text-center text-sm font-semibold transition-colors ${
                    plan.recommended
                      ? "bg-navy-700 text-white hover:bg-navy-800"
                      : "border border-navy-200 bg-navy-50 text-navy-800 hover:bg-navy-100"
                  }`}
                >
                  Select Package
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ──────────── Why Us Section ──────────── */}
      <section className="bg-navy-800 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid opacity-20 pointer-events-none" />
        <Container className="relative">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Accredited expertise. No guessing games."
            intro="We interact with the Corporate Affairs Commission (CAC) and IP registries daily to deliver stress-free corporate services."
            light
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((feat) => (
              <div key={feat.title} className="flex flex-col">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-gold-400 ring-1 ring-white/10">
                  <Icon name={feat.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {feat.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ──────────── Testimonials ──────────── */}
      <section className="bg-white py-24">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl">
              Trusted by Builders Across Nigeria
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-xl border border-navy-100 bg-navy-50 p-6 shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex gap-1 text-gold-500">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-sm">★</span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm italic leading-relaxed text-navy-800">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-navy-100 pt-4">
                  <div className="text-sm font-bold text-navy-900">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ──────────── FAQ Section ──────────── */}
      <section className="bg-navy-50 py-24 border-t border-navy-100">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <SectionHeading
                eyebrow="FAQ"
                title="Got questions? We've got answers."
                intro="Here are some of the most common questions we get about registering and managing businesses in Nigeria."
              />
              <div className="mt-6">
                <Button
                  href={`https://wa.me/${site.whatsapp}`}
                  variant="outline"
                  className="inline-flex items-center gap-2"
                >
                  <Icon name="whatsapp" className="h-4 w-4 text-emerald-600" />
                  Ask via WhatsApp
                </Button>
              </div>
            </div>
            <div>
              <Faq items={faqs} />
            </div>
          </div>
        </Container>
      </section>

      {/* ──────────── Final CTA Banner ──────────── */}
      <section className="bg-white py-12">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gold-400 to-gold-500 px-6 py-14 text-center sm:px-12">
            <div className="relative mx-auto max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-navy-900">
                {site.name} — Accredited CAC Agent
              </div>
              <h2 className="text-3xl font-bold text-navy-950 text-balance sm:text-4xl uppercase">
                Start Your CAC Registration Today
              </h2>
              <p className="mt-4 text-navy-900/80 font-medium">
                Join thousands of successful Nigerian business owners. No friction, no stress, 100% professional service from a verified accredited agency.
              </p>
              <div className="mt-8">
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  className="inline-flex items-center gap-3 rounded-xl bg-navy-900 px-8 py-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-navy-950"
                >
                  <Icon name="whatsapp" className="h-5 w-5" />
                  Start on WhatsApp
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-bold uppercase tracking-[0.15em] text-navy-900/70">
                <span>24-72 Hour Delivery</span>
                <span className="text-navy-900/30">◆</span>
                <span>100% Accredited</span>
                <span className="text-navy-900/30">◆</span>
                <span>Zero Office Visit</span>
                <span className="text-navy-900/30">◆</span>
                <span>Free Consultation</span>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
