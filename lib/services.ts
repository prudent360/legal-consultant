export type Service = {
  slug: string;
  icon: string;
  category: string;
  title: string;
  short: string;
  tagline: string;
  overview: string[];
  idealFor: string[];
  includes: string[];
  documents: string[];
  timeline: string;
  priceFrom?: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "business-name-registration",
    icon: "store",
    category: "CAC Registration",
    title: "Business Name (BN) Registration",
    short:
      "Register a sole proprietorship or partnership business name with the CAC and start trading legally.",
    tagline: "The fastest, most affordable way to formalise a small business.",
    overview: [
      "A Business Name registration is ideal for freelancers, sole traders, small enterprises and partnerships that want a legally recognised name to open a corporate bank account and win contracts.",
      "We handle the entire process end-to-end — name availability search, reservation, preparation of documents and filing at the Corporate Affairs Commission — so you receive your certificate and status report without visiting any office.",
    ],
    idealFor: [
      "Sole proprietors and freelancers",
      "Small shops and market traders",
      "Two or more partners running a venture",
      "Anyone needing a corporate bank account quickly",
    ],
    includes: [
      "Name availability search & reservation",
      "Preparation & filing of all CAC forms",
      "Certificate of Registration",
      "Certified status report",
      "Guidance on opening a corporate account",
    ],
    documents: [
      "Valid means of ID (NIN, driver's licence or int'l passport)",
      "Passport photograph",
      "Proposed business name(s) — 2 options",
      "Nature of business & business address",
    ],
    timeline: "3 – 7 working days",
    priceFrom: "₦25,000",
    featured: true,
  },
  {
    slug: "limited-liability-company",
    icon: "building",
    category: "CAC Registration",
    title: "Private Limited Company (LTD)",
    short:
      "Incorporate a private company limited by shares — the standard structure for growing businesses and startups.",
    tagline: "Separate legal entity, limited liability, investor-ready.",
    overview: [
      "A company limited by shares (LTD) is the most popular structure for businesses that want to scale, raise capital, protect the owners' personal assets and build long-term credibility.",
      "We register your company under the Companies and Allied Matters Act (CAMA) 2020 — including share allotment, directors, shareholders and your registered address — and deliver a complete incorporation pack ready for banking, tax and investment.",
    ],
    idealFor: [
      "Startups seeking investment or grants",
      "Businesses that want limited liability",
      "Companies bidding for larger contracts",
      "Founders building a scalable brand",
    ],
    includes: [
      "Name search & reservation",
      "Full CAC incorporation (CAMA 2020)",
      "Certificate of Incorporation",
      "Memorandum & Articles of Association",
      "Status report with TIN",
      "Share structure & director/shareholder setup",
    ],
    documents: [
      "Valid ID for each director & shareholder",
      "Passport photographs",
      "Registered company address",
      "Share capital & shareholding split",
      "Proposed company name(s) — 2 options",
    ],
    timeline: "5 – 10 working days",
    priceFrom: "₦75,000",
    featured: true,
  },
  {
    slug: "company-limited-by-guarantee",
    icon: "handshake",
    category: "CAC Registration",
    title: "Company Limited by Guarantee (LTD/GTE)",
    short:
      "Register a non-profit company limited by guarantee for foundations, associations and charitable ventures.",
    tagline: "For not-for-profit objectives that need corporate standing.",
    overview: [
      "A company limited by guarantee is used for non-profit objectives — education, research, charity, sports, culture and social development — where income is applied solely to promoting the company's objects and not distributed to members.",
      "This structure requires the consent of the Attorney-General of the Federation. We manage the additional approvals, drafting and filing so your organisation is properly incorporated.",
    ],
    idealFor: [
      "Foundations and charities",
      "Professional and trade associations",
      "Research and educational bodies",
      "Social enterprises with non-profit objects",
    ],
    includes: [
      "Name search & reservation",
      "Drafting of objects & governance clauses",
      "Attorney-General's consent processing",
      "Full CAC filing & incorporation",
      "Certificate & constitutional documents",
    ],
    documents: [
      "Valid ID for each trustee/member",
      "Passport photographs",
      "Statement of non-profit objects",
      "Registered address",
      "Proposed name(s) — 2 options",
    ],
    timeline: "4 – 10 weeks (subject to A-G consent)",
    priceFrom: "₦250,000",
  },
  {
    slug: "incorporated-trustees",
    icon: "users",
    category: "CAC Registration",
    title: "Incorporated Trustees (NGO / Church / Association)",
    short:
      "Register your NGO, church, mosque, club or community association as Incorporated Trustees under Part F of CAMA.",
    tagline: "Give your association legal identity and perpetual succession.",
    overview: [
      "Incorporated Trustees is the structure for NGOs, religious bodies, foundations, clubs, unions and community associations. It gives the organisation a legal identity distinct from its members and the power to own property and operate accounts in its own name.",
      "The process includes newspaper publication, a mandatory objection window and trustee documentation. We coordinate every step and keep you updated to registration.",
    ],
    idealFor: [
      "NGOs and community-based organisations",
      "Churches, mosques and religious bodies",
      "Alumni associations, unions and clubs",
      "Foundations and social causes",
    ],
    includes: [
      "Name search & reservation",
      "Constitution drafting",
      "Trustee declarations & board resolution",
      "Newspaper publication & objection handling",
      "Full CAC filing & certificate",
    ],
    documents: [
      "Valid ID for each trustee",
      "Passport photographs of trustees",
      "Constitution / rules of the association",
      "Minutes appointing trustees",
      "Registered address & proposed name(s)",
    ],
    timeline: "6 – 12 weeks",
    priceFrom: "₦180,000",
  },
  {
    slug: "annual-returns",
    icon: "calendar",
    category: "Compliance",
    title: "Annual Returns Filing",
    short:
      "Keep your business active and in good standing by filing your CAC annual returns on time.",
    tagline: "Avoid penalties, delisting and 'inactive' status.",
    overview: [
      "Every registered business and company is required to file annual returns with the CAC. Failure to file leads to penalties, an 'inactive' status that blocks post-incorporation changes, and can ultimately result in your company being struck off.",
      "We reconcile your outstanding years, calculate the fees and penalties, and file everything correctly so your CAC status returns to active — with a fresh status report to prove it.",
    ],
    idealFor: [
      "Companies with outstanding returns",
      "Businesses needing an 'active' status report",
      "Anyone about to make post-incorporation changes",
      "Companies bidding for contracts or loans",
    ],
    includes: [
      "Review of filing history",
      "Computation of returns & penalties",
      "Filing for all outstanding years",
      "Updated status report",
      "Compliance calendar for future filings",
    ],
    documents: [
      "CAC registration number (RC/BN)",
      "Certificate of incorporation/registration",
      "Latest audited accounts (for companies, where applicable)",
    ],
    timeline: "2 – 5 working days",
    priceFrom: "₦20,000 / year",
    featured: true,
  },
  {
    slug: "post-incorporation",
    icon: "edit",
    category: "Incorporation Matters",
    title: "Post-Incorporation & Incorporation Matters",
    short:
      "Change of name, directors, shareholding, address, share capital increase, and all other CAC filings.",
    tagline: "Every change to your company, handled correctly at the CAC.",
    overview: [
      "As your company grows, its records must be kept up to date at the CAC. Whether you are adding a director, transferring shares, increasing share capital, changing your registered address or business objects, each change requires the right resolutions and statutory filings.",
      "We prepare the board and members' resolutions, draft the required forms and file them at the Commission — keeping your records accurate and your company compliant.",
    ],
    idealFor: [
      "Companies restructuring ownership",
      "Businesses relocating or rebranding",
      "Companies raising capital",
      "Any change to directors or secretary",
    ],
    includes: [
      "Change of company name",
      "Appointment / removal of directors",
      "Share transfer & allotment",
      "Increase in share capital",
      "Change of registered address & objects",
      "Resolutions and full CAC filing",
    ],
    documents: [
      "Certificate of incorporation",
      "Existing status report",
      "Relevant resolutions / IDs as applicable",
    ],
    timeline: "5 – 15 working days",
    priceFrom: "₦40,000",
  },
  {
    slug: "intellectual-property",
    icon: "shield",
    category: "Intellectual Property",
    title: "Trademark, Copyright & IP Registration",
    short:
      "Protect your brand name, logo, creative works and inventions with trademark, copyright and patent registration.",
    tagline: "Own your brand before someone else claims it.",
    overview: [
      "Your brand is one of your most valuable assets. Registering a trademark gives you the exclusive right to your name and logo, stops copycats, and is essential before you scale or franchise.",
      "We handle trademark searches and registration, copyright of creative and literary works, patent and design filings, and IP assignments — securing your rights at the Trademarks, Patents and Designs Registry and the Nigerian Copyright Commission.",
    ],
    idealFor: [
      "Founders protecting a brand name or logo",
      "Creators, authors, musicians and studios",
      "Product businesses and inventors",
      "Franchises and businesses licensing IP",
    ],
    includes: [
      "Trademark availability search",
      "Trademark filing & acknowledgement",
      "Certificate of registration (on grant)",
      "Copyright registration",
      "Patent & industrial design filing",
      "IP assignments & renewals",
    ],
    documents: [
      "Clear copy of the mark / logo (for trademarks)",
      "Applicant details (individual or company)",
      "Class of goods/services",
      "Copy of the work (for copyright)",
    ],
    timeline: "Acknowledgement in days; full grant varies",
    priceFrom: "₦60,000",
    featured: true,
  },
  {
    slug: "startup-advisory",
    icon: "rocket",
    category: "Advisory",
    title: "Startup Advisory",
    short:
      "Entity selection, founder agreements, equity structuring and the legal foundations that make you fundable.",
    tagline: "Build on the right legal foundation from day one.",
    overview: [
      "The choices you make at incorporation — structure, share split, vesting and founder agreements — determine how easily you can raise money and avoid disputes later. Most founder fallouts trace back to decisions never put in writing.",
      "We advise founders on the right entity and structure, draft shareholders' and founders' agreements, set up equity and vesting, and get you Startup-Act-ready — so you can focus on building while your legal base is solid and investor-friendly.",
    ],
    idealFor: [
      "Early-stage founders and co-founders",
      "Teams preparing to raise funding",
      "Startups issuing equity or options",
      "Founders formalising a partnership",
    ],
    includes: [
      "Entity & structure advisory",
      "Founders' & shareholders' agreements",
      "Equity split & vesting schedules",
      "Employee stock option guidance",
      "Nigeria Startup Act labelling guidance",
      "Data protection & regulatory pointers",
    ],
    documents: [
      "Overview of the business & founders",
      "Proposed ownership split",
      "Any existing agreements",
    ],
    timeline: "Ongoing / by engagement",
    priceFrom: "By consultation",
  },
  {
    slug: "compliance-support",
    icon: "check",
    category: "Compliance",
    title: "General Compliance Support",
    short:
      "TIN, tax registration, SCUML, NDPR data protection, regulatory permits and retainer compliance.",
    tagline: "Stay compliant across every agency, all year round.",
    overview: [
      "Registration is only the beginning. Staying compliant means TIN and tax registration, SCUML (for relevant businesses), NDPR/NDPA data-protection filings, sector permits and timely returns.",
      "We provide one point of contact for your ongoing compliance — mapping your obligations, handling the filings and giving you a calendar so nothing slips through the cracks.",
    ],
    idealFor: [
      "Companies wanting a compliance retainer",
      "Businesses in regulated sectors",
      "Startups handling customer data (NDPR/NDPA)",
      "Firms needing SCUML or sector permits",
    ],
    includes: [
      "TIN & tax registration (FIRS)",
      "SCUML registration",
      "NDPR / NDPA data-protection filing",
      "Regulatory & sector permits",
      "Compliance audit & calendar",
      "Optional monthly retainer",
    ],
    documents: [
      "CAC certificate & status report",
      "Company details & directors' IDs",
      "Nature of business / sector",
    ],
    timeline: "Varies by filing",
    priceFrom: "By engagement",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const featuredServices = services.filter((s) => s.featured);
