export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: { label: string; text: string }[] }
  | { type: "callout"; title: string; body: string }
  | { type: "cta"; title: string; body: string; button?: string };

export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  date: string; // ISO
  updated?: string;
  readingMins: number;
  emoji: string;
  quickInsights: string[];
  body: Block[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const posts: Post[] = [
  {
    slug: "documents-needed-for-tax-clearance-certificate",
    title: "Documents Needed for a Tax Clearance Certificate in Nigeria",
    category: "Compliance Guide",
    excerpt:
      "A complete, up-to-date checklist of every document you need to obtain a Tax Clearance Certificate (TCC) in Nigeria — for individuals, companies and NGOs — plus the process and how to avoid delays.",
    author: "Avi Legal Team",
    date: "2026-05-31",
    updated: "2026-07-05",
    readingMins: 8,
    emoji: "🧾",
    quickInsights: [
      "A TCC confirms that your taxes for the three preceding years are fully settled.",
      "Every applicant needs a valid TIN and evidence of tax payments.",
      "Companies must add CAC documents and audited financial statements.",
      "Most delays come from incomplete records or unpaid taxes — fix these first.",
    ],
    body: [
      {
        type: "callout",
        title: "Quick answer",
        body: "To get a Tax Clearance Certificate in Nigeria you need your Taxpayer Identification Number (TIN), evidence of tax payments for the last three years, financial statements, bank statements, proof of address and a valid means of identification. Companies and NGOs must also provide their CAC incorporation documents.",
      },
      {
        type: "h2",
        text: "What is a Tax Clearance Certificate (TCC)?",
      },
      {
        type: "p",
        text: "A Tax Clearance Certificate is an official document issued by the relevant tax authority — the Federal Inland Revenue Service (FIRS) for companies, or a State Internal Revenue Service for individuals — confirming that a taxpayer has fully settled their tax obligations for the three years immediately preceding the year of application.",
      },
      {
        type: "p",
        text: "It is one of the most frequently requested compliance documents in Nigeria. You will typically be asked for a TCC when bidding for contracts, opening certain corporate accounts, applying for loans, registering with regulators, or processing certain immigration and licensing matters.",
      },
      {
        type: "h2",
        text: "Who needs a TCC?",
      },
      {
        type: "ul",
        items: [
          "Companies bidding for government or corporate contracts",
          "Business owners and self-employed professionals",
          "Salaried individuals who need proof of tax compliance",
          "NGOs and non-profits applying for grants or permits",
          "Anyone renewing a licence or permit that requires tax clearance",
        ],
      },
      {
        type: "h2",
        text: "General documents required (all applicants)",
      },
      {
        type: "p",
        text: "Regardless of whether you are applying as an individual or a company, you will need the following core documents ready before you begin.",
      },
      {
        type: "ol",
        items: [
          {
            label: "Taxpayer Identification Number (TIN)",
            text: "Your unique TIN issued by the tax authority. If you do not have one yet, it must be generated first.",
          },
          {
            label: "Evidence of tax payments",
            text: "Receipts or e-payment confirmations covering the three preceding years of assessment.",
          },
          {
            label: "Financial statements",
            text: "Audited accounts for companies, or a statement of affairs / income for individuals and sole proprietors.",
          },
          {
            label: "Bank statements",
            text: "Recent statements that support the income and payments you have declared.",
          },
          {
            label: "Proof of address",
            text: "A recent utility bill or tenancy document showing your business or residential address.",
          },
          {
            label: "Means of identification",
            text: "A valid NIN slip, international passport, driver's licence or voter's card.",
          },
        ],
      },
      {
        type: "h2",
        text: "Additional documents for individuals",
      },
      {
        type: "h3",
        text: "For salaried employees",
      },
      {
        type: "ul",
        items: [
          "Letter of employment or a recent pay slip",
          "Evidence of PAYE deductions remitted by your employer",
          "Annual income tax returns filed with the state tax authority",
        ],
      },
      {
        type: "h3",
        text: "For self-employed professionals and sole proprietors",
      },
      {
        type: "ul",
        items: [
          "Business Name registration certificate (if registered)",
          "Records of business income and expenses",
          "Evidence of direct assessment or presumptive tax payments",
        ],
      },
      {
        type: "cta",
        title: "Not sure which documents apply to you?",
        body: "Send us a message and our team will confirm exactly what you need and handle the filing on your behalf.",
        button: "Ask on WhatsApp",
      },
      {
        type: "h2",
        text: "Additional documents for companies",
      },
      {
        type: "ul",
        items: [
          "Certificate of Incorporation and CAC status report",
          "Memorandum and Articles of Association",
          "Audited financial statements for the relevant years",
          "Evidence of Companies Income Tax (CIT) payments",
          "Evidence of VAT registration and returns, where applicable",
        ],
      },
      {
        type: "h3",
        text: "Additional for NGOs and non-profits",
      },
      {
        type: "ul",
        items: [
          "Certificate of Incorporated Trustees and constitution",
          "Evidence of exemption status, where granted",
          "Statement of activities and financial reports for the period",
        ],
      },
      {
        type: "h2",
        text: "The application process, step by step",
      },
      {
        type: "ol",
        items: [
          {
            label: "Confirm your TIN",
            text: "Ensure you have a valid TIN and that your registration details are accurate.",
          },
          {
            label: "Reconcile your tax position",
            text: "Compute and settle any outstanding taxes for the preceding three years.",
          },
          {
            label: "Assemble your documents",
            text: "Gather every document on the checklist above in clear, legible copies.",
          },
          {
            label: "File the application",
            text: "Submit to the appropriate tax authority (FIRS for companies, State IRS for individuals).",
          },
          {
            label: "Respond to queries",
            text: "Provide any additional information the assessor requests promptly to avoid delays.",
          },
          {
            label: "Collect your certificate",
            text: "Once approved, your TCC is issued for the relevant years of assessment.",
          },
        ],
      },
      {
        type: "h2",
        text: "Common challenges and how to avoid them",
      },
      {
        type: "ol",
        items: [
          {
            label: "Missing or incomplete documents",
            text: "Use a checklist and confirm every item before submission.",
          },
          {
            label: "Inaccurate financial records",
            text: "Keep clean, reconciled books so declarations match your bank activity.",
          },
          {
            label: "Unpaid or underpaid taxes",
            text: "Settle liabilities early — a TCC cannot be issued with outstanding taxes.",
          },
          {
            label: "Mismatched registration details",
            text: "Ensure your TIN, CAC and bank records all carry consistent information.",
          },
        ],
      },
      {
        type: "h2",
        text: "How Avi Legal can help",
      },
      {
        type: "p",
        text: "Getting a TCC is straightforward when your records are in order — and frustrating when they are not. Our team handles TIN registration, reconciles your tax position, prepares your documents and liaises with the tax authority so your certificate is issued without the back-and-forth.",
      },
      {
        type: "cta",
        title: "Get your TIN & Tax Clearance fast",
        body: "Let our compliance team handle the paperwork end to end. Fixed pricing, clear timeline, no office visits.",
        button: "Get Support on WhatsApp",
      },
      {
        type: "h2",
        text: "Conclusion",
      },
      {
        type: "p",
        text: "A Tax Clearance Certificate is proof that your tax affairs are in good standing. By gathering the right documents up front and clearing any outstanding liabilities, you can obtain your TCC smoothly and keep your business contract-ready all year round.",
      },
    ],
    faqs: [
      {
        q: "How long is a Tax Clearance Certificate valid?",
        a: "A TCC is generally valid for the year in which it is issued and typically covers the three preceding years of assessment. You will usually need to renew it annually.",
      },
      {
        q: "Can I get a TCC if I have unpaid taxes?",
        a: "No. The tax authority will not issue a certificate until any outstanding taxes for the relevant years have been assessed and fully paid.",
      },
      {
        q: "Do I need a TIN before applying?",
        a: "Yes. A valid Taxpayer Identification Number is mandatory. If you don't have one, it must be generated before you can apply for a TCC.",
      },
      {
        q: "How long does it take to get a TCC?",
        a: "Timelines vary by tax office and how complete your records are. With everything in order and taxes settled, it is often issued within a few working days to a couple of weeks.",
      },
    ],
    related: [
      "how-to-file-cac-annual-returns",
      "how-to-get-tin-in-nigeria",
      "business-name-vs-limited-company",
    ],
  },
  {
    slug: "how-to-file-cac-annual-returns",
    title: "How to File CAC Annual Returns (and Avoid Penalties)",
    category: "Compliance Guide",
    excerpt:
      "Every registered business must file annual returns with the CAC. Here's what annual returns are, why they matter, and how to file them without penalties.",
    author: "Avi Legal Team",
    date: "2026-04-18",
    readingMins: 6,
    emoji: "📅",
    quickInsights: [
      "Annual returns keep your business 'active' at the CAC.",
      "Late filing attracts penalties that grow each year.",
      "You must be up to date before making any post-incorporation changes.",
    ],
    body: [
      {
        type: "callout",
        title: "Quick answer",
        body: "Annual returns are a yearly statutory filing that confirms your company or business name is still operating. File them on time to keep your CAC status active and avoid penalties.",
      },
      { type: "h2", text: "What are CAC annual returns?" },
      {
        type: "p",
        text: "Annual returns are a mandatory yearly filing that every registered business name, company and incorporated trustee must submit to the Corporate Affairs Commission. They confirm the entity is still in operation and keep its records current.",
      },
      { type: "h2", text: "Why filing on time matters" },
      {
        type: "ul",
        items: [
          "Keeps your CAC status 'active' rather than 'inactive'",
          "Avoids penalties that accumulate for each year missed",
          "Is required before changing directors, address or share capital",
          "Signals good standing to banks, partners and contract awarders",
        ],
      },
      { type: "h2", text: "What you need to file" },
      {
        type: "ol",
        items: [
          { label: "Registration number", text: "Your RC or BN number." },
          { label: "Certificate", text: "Your certificate of incorporation or registration." },
          { label: "Financials", text: "Audited accounts for companies, where applicable." },
        ],
      },
      {
        type: "cta",
        title: "Behind on your annual returns?",
        body: "We reconcile all outstanding years, compute the penalties and file everything to restore your active status.",
        button: "Get Support on WhatsApp",
      },
    ],
    faqs: [
      {
        q: "What happens if I never file annual returns?",
        a: "Your company can be marked inactive and ultimately struck off the register. Penalties also continue to accrue for each year missed.",
      },
      {
        q: "How much does filing cost?",
        a: "It depends on the entity type and how many years are outstanding. We provide a clear, itemised quote covering our fee plus the applicable CAC charges.",
      },
    ],
    related: [
      "documents-needed-for-tax-clearance-certificate",
      "how-to-get-tin-in-nigeria",
    ],
  },
  {
    slug: "how-to-get-tin-in-nigeria",
    title: "How to Get a Tax Identification Number (TIN) in Nigeria",
    category: "Tax & Compliance",
    excerpt:
      "A TIN is the foundation of tax compliance in Nigeria. Learn who needs one, the documents required, and how to get yours quickly.",
    author: "Avi Legal Team",
    date: "2026-03-22",
    readingMins: 5,
    emoji: "🔢",
    quickInsights: [
      "Every taxable person and registered business needs a TIN.",
      "Companies are often issued a TIN automatically on incorporation.",
      "A TIN is required for bank accounts, contracts and tax clearance.",
    ],
    body: [
      {
        type: "callout",
        title: "Quick answer",
        body: "A Tax Identification Number is a unique number that identifies you for tax purposes. Individuals can obtain one with a valid ID and BVN/NIN, while companies usually receive one automatically at incorporation.",
      },
      { type: "h2", text: "What is a TIN and who needs one?" },
      {
        type: "p",
        text: "A Taxpayer Identification Number uniquely identifies an individual or entity for tax purposes. It is required to open corporate bank accounts, file taxes, obtain a Tax Clearance Certificate and transact with government agencies.",
      },
      { type: "h2", text: "Documents you'll need" },
      {
        type: "ul",
        items: [
          "Valid means of identification (NIN, passport or driver's licence)",
          "BVN for individuals",
          "CAC certificate and status report for registered businesses",
          "Proof of address",
        ],
      },
      {
        type: "cta",
        title: "Need a TIN quickly?",
        body: "We handle TIN registration for individuals and companies so you can move on with banking and compliance.",
        button: "Get Support on WhatsApp",
      },
    ],
    faqs: [
      {
        q: "Is there a fee to get a TIN?",
        a: "TIN issuance itself is free, but we charge a small professional fee to process it correctly and quickly on your behalf.",
      },
      {
        q: "Do companies need to apply separately?",
        a: "In most cases a TIN is generated automatically when a company is incorporated. If it wasn't, we can retrieve or register it for you.",
      },
    ],
    related: [
      "documents-needed-for-tax-clearance-certificate",
      "how-to-file-cac-annual-returns",
    ],
  },
  {
    slug: "business-name-vs-limited-company",
    title: "Business Name vs Limited Company: Which Should You Register?",
    category: "CAC Registration",
    excerpt:
      "Choosing between a Business Name and a Limited Company shapes your liability, taxes and ability to raise capital. Here's how to decide.",
    author: "Avi Legal Team",
    date: "2026-02-14",
    readingMins: 6,
    emoji: "⚖️",
    quickInsights: [
      "A Business Name is cheaper and faster but offers no liability protection.",
      "A Limited Company is a separate legal entity with limited liability.",
      "Most growth-focused founders should register a Limited Company.",
    ],
    body: [
      {
        type: "callout",
        title: "Quick answer",
        body: "Register a Business Name if you're a sole trader testing an idea on a budget. Register a Limited Company if you want limited liability, investor-readiness and long-term credibility.",
      },
      { type: "h2", text: "What is a Business Name?" },
      {
        type: "p",
        text: "A Business Name is the simplest structure — ideal for sole proprietors and partnerships. It is quick and affordable to register, but the owner and the business are legally the same, so there is no separation of personal and business liability.",
      },
      { type: "h2", text: "What is a Limited Company?" },
      {
        type: "p",
        text: "A private company limited by shares is a separate legal entity from its owners. It offers limited liability, can raise capital by issuing shares, and generally has stronger credibility with banks, investors and larger clients.",
      },
      { type: "h2", text: "How to choose" },
      {
        type: "ul",
        items: [
          "Choose a Business Name for low cost and simplicity",
          "Choose a Limited Company for liability protection and growth",
          "Consider your plans to raise funding or win larger contracts",
        ],
      },
      {
        type: "cta",
        title: "Still deciding?",
        body: "Tell us about your business and we'll recommend the right structure — then register it for you.",
        button: "Get Support on WhatsApp",
      },
    ],
    faqs: [
      {
        q: "Can I upgrade a Business Name to a Limited Company later?",
        a: "You can't directly convert one to the other, but you can register a new Limited Company and transfer your operations to it. We can guide you through the transition.",
      },
      {
        q: "Which is more expensive to run?",
        a: "A Limited Company has more compliance obligations (such as audited accounts) so it costs a little more to maintain, but the liability protection and credibility are usually worth it.",
      },
    ],
    related: [
      "how-to-file-cac-annual-returns",
      "documents-needed-for-tax-clearance-certificate",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getRelated(post: Post) {
  return post.related
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is Post => Boolean(p));
}
