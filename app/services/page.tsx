import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { CTA } from "@/components/CTA";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "CAC registration, annual returns, incorporation matters, trademark & IP registration, startup advisory and compliance support — all handled end-to-end.",
};

const categories = [
  "CAC Registration",
  "Compliance",
  "Incorporation Matters",
  "Intellectual Property",
  "Advisory",
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="End-to-end business, compliance & IP services"
        intro="Whatever stage you're at — registering, staying compliant, or protecting your brand — we have a done-for-you service for it."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {categories.map((category) => {
        const group = services.filter((s) => s.category === category);
        if (group.length === 0) return null;
        return (
          <section
            key={category}
            className="border-b border-navy-100 bg-white py-14 last:border-0 even:bg-paper"
          >
            <Container>
              <h2 className="font-serif text-2xl font-semibold text-navy-900">
                {category}
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            </Container>
          </section>
        );
      })}

      <CTA />
    </>
  );
}
