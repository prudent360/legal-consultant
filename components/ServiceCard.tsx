import Link from "next/link";
import { Icon } from "./Icon";
import type { Service } from "@/lib/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-navy-200 hover:shadow-xl hover:shadow-navy-900/5"
    >
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-500 to-gold-300 transition-transform duration-300 group-hover:scale-x-100" />
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700 ring-1 ring-navy-100 transition-colors group-hover:bg-navy-800 group-hover:text-gold-400">
        <Icon name={service.icon} className="h-6 w-6" />
      </span>
      <span className="mt-2 pt-4 text-[11px] font-semibold uppercase tracking-wider text-gold-600">
        {service.category}
      </span>
      <h3 className="mt-1 font-serif text-lg font-semibold text-navy-900">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">
        {service.short}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800">
        Learn more
        <Icon
          name="arrowRight"
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
