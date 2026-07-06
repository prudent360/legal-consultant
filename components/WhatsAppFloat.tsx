import { Icon } from "./Icon";
import { site } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
        "Hello Avi Legal, I'd like to make an enquiry about your services.",
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
    >
      <Icon name="whatsapp" className="h-5 w-5" fill="currentColor" stroke="none" />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
