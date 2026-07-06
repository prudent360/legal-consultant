import Link from "next/link";
import { Container, Eyebrow } from "./ui";
import { Icon } from "./Icon";

type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-60" />
      <div
        className="pointer-events-none absolute -right-20 -top-10 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden
      />
      <Container className="relative py-16 lg:py-20">
        {crumbs && (
          <nav className="mb-6 flex items-center gap-2 text-sm text-navy-300">
            {crumbs.map((c, i) => (
              <span key={c.label} className="inline-flex items-center gap-2">
                {i > 0 && <span className="text-navy-500">/</span>}
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-navy-100">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className="max-w-3xl">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-5xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 text-lg leading-relaxed text-navy-100 text-pretty">
              {intro}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}

export { Icon };
