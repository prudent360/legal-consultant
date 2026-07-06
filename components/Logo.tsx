import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5">
      <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-navy-700 to-navy-900 shadow-sm ring-1 ring-navy-900/10">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-gold-400"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3v18M8 21h8" />
          <path d="M7 7h10l-2.5-4h-5L7 7Z" />
          <path d="M7 7l-3 6a3 3 0 0 0 6 0L7 7Z" />
          <path d="M17 7l3 6a3 3 0 0 1-6 0l3-6Z" />
        </svg>
      </span>
      <span
        className={`font-serif text-xl font-semibold tracking-tight ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {site.name}
      </span>
    </Link>
  );
}
