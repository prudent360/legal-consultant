"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const inputCls =
  "w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-400 outline-none transition-colors focus:border-navy-600 focus:ring-2 focus:ring-navy-600/20";
const labelCls = "block text-sm font-medium text-navy-800";

export function EnquiryForm({
  defaultService = "",
  compact = false,
}: {
  defaultService?: string;
  compact?: boolean;
}) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const serviceSlug = String(data.get("service") || "");
    const message = String(data.get("message") || "");
    const serviceLabel =
      services.find((s) => s.slug === serviceSlug)?.title || "General enquiry";

    const lines = [
      `Hello ${site.name}, I'd like to make an enquiry.`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Service: ${serviceLabel}`,
      message ? `Details: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines)}`;
    window.open(wa, "_blank", "noopener,noreferrer");
    setSent(true);
    form.reset();
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-navy-100 bg-paper p-8 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-navy-800 text-gold-400">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-serif text-xl font-semibold text-navy-900">
          Thank you — we&apos;ve got your details
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-navy-600">
          Your enquiry has opened in WhatsApp so we can respond instantly. If it
          didn&apos;t, reach us at{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-medium text-navy-800 underline"
          >
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-sm font-semibold text-navy-800 hover:text-navy-950"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div className="space-y-1.5">
          <label className={labelCls} htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            name="name"
            required
            placeholder="Jane Doe"
            className={inputCls}
          />
        </div>
        <div className="space-y-1.5">
          <label className={labelCls} htmlFor="phone">
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            required
            inputMode="tel"
            placeholder="080 0000 0000"
            className={inputCls}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className={labelCls} htmlFor="email">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className={inputCls}
        />
      </div>

      <div className="space-y-1.5">
        <label className={labelCls} htmlFor="service">
          Service you need
        </label>
        <select
          id="service"
          name="service"
          defaultValue={defaultService}
          className={inputCls}
        >
          <option value="">Select a service…</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label className={labelCls} htmlFor="message">
          Tell us a bit more{" "}
          <span className="font-normal text-navy-400">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="e.g. I want to register a limited company with two directors…"
          className={inputCls}
        />
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm font-semibold text-navy-950 shadow-sm shadow-gold-600/30 transition-colors hover:bg-gold-400"
      >
        Get my free quote
        <Icon
          name="arrowRight"
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        />
      </button>
      <p className="text-center text-xs text-navy-500">
        By submitting you agree to be contacted about your enquiry. We never
        share your details.
      </p>
    </form>
  );
}
