import { Container, Button } from "./ui";
import { site } from "@/lib/site";

export function CTA() {
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 text-center sm:px-12">
          <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-60" />
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl"
            aria-hidden
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-white text-balance sm:text-4xl">
              Ready to register or protect your business?
            </h2>
            <p className="mt-4 text-navy-200">
              Get a fixed quote in minutes. Our team handles the paperwork,
              filing and follow-up — you just approve and receive your
              documents.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/get-started" variant="gold" withArrow>
                Get started now
              </Button>
              <Button href={`tel:${site.phoneHref}`} variant="ghost">
                Call {site.phone}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
