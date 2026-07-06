import { Icon } from "./Icon";
import { slugify, type Block } from "@/lib/blog";
import { site } from "@/lib/site";

function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={i}
                id={slugify(block.text)}
                className="scroll-mt-28 pt-4 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl"
              >
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={i}
                className="pt-2 text-lg font-bold text-navy-900"
              >
                {block.text}
              </h3>
            );
          case "p":
            return (
              <p key={i} className="text-[17px] leading-8 text-gray-600">
                {block.text}
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="space-y-3">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Icon
                      name="check"
                      className="mt-1 h-5 w-5 shrink-0 text-navy-600"
                    />
                    <span className="text-[17px] leading-7 text-gray-600">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="space-y-4">
                {block.items.map((item, idx) => (
                  <li key={item.label} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-navy-800 text-sm font-bold text-white">
                      {idx + 1}
                    </span>
                    <div className="pt-0.5">
                      <span className="font-bold text-navy-900">
                        {item.label}
                      </span>
                      <span className="text-[17px] leading-7 text-gray-600">
                        {" "}
                        — {item.text}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            );
          case "callout":
            return (
              <div
                key={i}
                className="rounded-2xl border border-navy-100 bg-navy-50 p-6"
              >
                <div className="flex items-center gap-2">
                  <Icon name="bulb" className="h-5 w-5 text-navy-700" />
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-navy-700">
                    {block.title}
                  </span>
                </div>
                <p className="mt-3 text-[17px] font-medium leading-8 text-navy-900">
                  {block.body}
                </p>
              </div>
            );
          case "cta":
            return (
              <div
                key={i}
                className="my-4 overflow-hidden rounded-2xl bg-navy-950 p-7 sm:p-8"
              >
                <h3 className="text-xl font-bold text-white">{block.title}</h3>
                <p className="mt-2 leading-relaxed text-white/60">
                  {block.body}
                </p>
                <a
                  href={waLink(block.title)}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-navy-900 transition-transform hover:scale-[1.02]"
                >
                  <Icon name="whatsapp" className="h-5 w-5 text-navy-800" />
                  {block.button ?? "Get Support on WhatsApp"}
                </a>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
