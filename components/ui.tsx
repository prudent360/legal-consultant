import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "gold" | "outline" | "ghost";
  className?: string;
  withArrow?: boolean;
};

const variants = {
  primary:
    "bg-navy-800 text-white hover:bg-navy-900 shadow-sm shadow-navy-900/20",
  gold: "bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-sm shadow-gold-600/30",
  outline:
    "border border-navy-200 text-navy-800 hover:border-navy-800 hover:bg-navy-50",
  ghost: "text-white/90 hover:text-white",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  withArrow = false,
}: ButtonProps) {
  const external = href.startsWith("http") || href.startsWith("tel:");
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {withArrow && (
        <Icon
          name="arrowRight"
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function Eyebrow({
  children,
  center = false,
  light = false,
}: {
  children: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2.5 ${center ? "justify-center" : ""}`}
    >
      <span
        className={`h-px w-6 ${light ? "bg-gold-400" : "bg-gold-500"}`}
      />
      <span
        className={`text-xs font-semibold uppercase tracking-[0.18em] ${
          light ? "text-gold-300" : "text-gold-600"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow center={center} light={light}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={`mt-4 font-serif text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-4 text-base leading-relaxed text-pretty ${
            light ? "text-navy-100" : "text-navy-600"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
