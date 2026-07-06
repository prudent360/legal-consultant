import Link from "next/link";
import { Icon } from "./Icon";
import { Container } from "./ui";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

const company = [
  { label: "About Us", href: "/about" },
  { label: "Contact Support", href: "/contact" },
  { label: "Compliance Guides", href: "/services" },
];

const keywords = [
  "CAC Business Name Registration",
  "Limited Liability Company Setup",
  "Incorporated Trustees & NGO",
  "Annual Returns Filing",
  "Trademark & IP Protection",
  "SCUML Certificate Processing",
  "Startup Advisory Nigeria",
  "Post-Incorporation Changes",
];

export function Footer() {
  const initials = site.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <footer className="mt-auto bg-navy-950 text-navy-300">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1.2fr_1.2fr]">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white font-serif text-lg font-bold text-navy-900">
                {initials}
              </span>
              <span>
                <span className="block font-serif text-lg font-bold uppercase tracking-tight text-white">
                  {site.name}
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold-500">
                  Corporate &amp; IP Services
                </span>
              </span>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-navy-300">
              Nigeria&apos;s trusted corporate compliance and business
              registration platform. We help entrepreneurs formalize their
              ventures with the Corporate Affairs Commission seamlessly.
            </p>
            <div className="mt-6 inline-flex items-center gap-2">
              <Icon name="shield" className="h-4 w-4 text-gold-500" />
              <span className="text-sm font-medium text-navy-200">
                Accredited CAC Agent
              </span>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white">
              Company
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              {company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-navy-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white">
              Core Services
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              {services.slice(0, 5).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-navy-300 transition-colors hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-gold-500 transition-colors hover:text-gold-400"
                >
                  Show all services
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Icon name="mail" className="h-4 w-4 shrink-0 text-navy-400" />
                <a
                  href={`mailto:${site.email}`}
                  className="text-navy-300 transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="phone" className="h-4 w-4 shrink-0 text-navy-400" />
                <a
                  href={`tel:${site.phoneHref}`}
                  className="text-navy-300 transition-colors hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="mapPin" className="h-4 w-4 shrink-0 text-navy-400" />
                <span className="text-navy-300">{site.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-navy-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <Link href="/contact" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>

      {/* Keyword marquee */}
      <div className="overflow-hidden border-t border-white/5 py-5">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...keywords, ...keywords].map((k, i) => (
            <span
              key={i}
              className="text-xs font-bold uppercase tracking-[0.25em] text-white/10"
            >
              {k}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
