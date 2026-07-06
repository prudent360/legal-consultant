export const site = {
  name: "Avi Legal",
  tagline: "Corporate, Compliance & Intellectual Property Services",
  description:
    "Avi Legal helps founders and businesses register with the CAC, file annual returns, protect their brands, and stay compliant — fast, transparent, and fully online across Nigeria.",
  url: "https://avilegal.ng",
  phone: "+234 800 000 0000",
  phoneHref: "+2348000000000",
  whatsapp: "2348000000000",
  email: "hello@avilegal.ng",
  address: "Lagos, Nigeria",
  hours: "Mon – Sat, 8:00am – 6:00pm",
  socials: {
    twitter: "https://twitter.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    facebook: "https://facebook.com/",
  },
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
