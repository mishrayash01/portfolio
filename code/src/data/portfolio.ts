import type { FlowStepNode } from "@/react-app/components/FlowArchitectureToggle";
import { SITE_CONSTANTS } from "@/data/siteConstants";

export const personalInfo = {
  name: SITE_CONSTANTS.name,
  title: SITE_CONSTANTS.title,
  location: SITE_CONSTANTS.location,
  phone: SITE_CONSTANTS.phone,
  email: SITE_CONSTANTS.email,
  linkedin: SITE_CONSTANTS.linkedinUrl,
  github: SITE_CONSTANTS.githubUrl,
  portfolio: "grovize.in",
  summary: SITE_CONSTANTS.summary,
};

export const education = [
  {
    degree: SITE_CONSTANTS.educationPrimary.degree,
    institution: SITE_CONSTANTS.educationPrimary.institution,
    duration: "2023 — 2029 (Expected)",
    highlights: [
      "Relevant Coursework: Data Structures & Algorithms, Software Engineering, Product Strategy, Logic Building, Entrepreneurship",
    ],
  },
  {
    degree: SITE_CONSTANTS.educationSecondary.degree,
    institution: SITE_CONSTANTS.educationSecondary.institution,
    duration: SITE_CONSTANTS.educationSecondary.year,
  },
];

export const experience = [
  {
    role: "Founder & Product Lead",
    company: "GroVize (Post-Mortem Archive)",
    duration: "Aug 2023 — Discontinued",
    location: SITE_CONSTANTS.location,
    achievements: [
      "Spearheaded end-to-end product vision and execution for GroVize, a dual-platform B2B/B2C SaaS experiment targeting local businesses and consumers, driving the Product Lifecycle from ideation to MVP launch.",
      "Conducted user research across 200+ local retailers, cafe owners, and early end users — gathering field insights to inform the hyperlocal retail workflow design.",
      "Executed a structured discovery program with in-person interviews across 30+ persona archetypes (café owners, small retailers, end users) and prioritized the backlog using MoSCoW.",
      "Shipped the Merchant MVP in under 60 days using AI-assisted development (Cursor, Lovable) and ran a focused pilot in student hubs near Ghaziabad before archiving GroVize as a structured post-mortem.",
      "Formulated KPIs to evaluate inventory leakage reduction, billing cycle time, and retailer repeat usage — documenting why switching costs outweighed software value.",
    ],
  },
];

export type MetricSourceType = "observed" | "simulated" | "benchmark";

export interface CaseStudyMetric {
  label: string;
  value: string;
  source: MetricSourceType;
  note: string;
}

export interface CaseStudyConstraint {
  scope: "v1 Shipped" | "v2 Deferred" | "Constraint";
  item: string;
  rationale: string;
}

export interface CaseStudyDecision {
  bet: string;
  rationale: string;
}

export interface ProjectCaseStudy {
  problemAndPersona: {
    targetUser: string;
    workflowPain: string;
    costOfInaction: string;
  };
  constraintsAndTradeoffs: CaseStudyConstraint[];
  hypothesesAndDecisions: CaseStudyDecision[];
  metricsAndOutcomes: CaseStudyMetric[];
  nextStepsOrPostMortem: {
    statusLabel: string;
    summary: string;
    items: string[];
  };
}

export interface ProjectEntry {
  title: string;
  slug: string;
  badge?: string;
  category: string;
  summary: string;
  stack: string;
  url: string;
  caseStudyPath: string;
  highlight?: string;
  description: string[];
  caseStudy: ProjectCaseStudy;
  userFlow: FlowStepNode[];
  architecture: FlowStepNode[];
}

export const projects: ProjectEntry[] = [
  {
    title: "Compliance Shield",
    slug: "compliance-shield",
    badge: "Featured B2B Case Study",
    category: "B2B FinTech · GST Reconciliation & ITC Protection",
    summary:
      "Reconciles Purchase Registers against GSTR-2B before GSTR-3B filing — flagging Section 16(2)(aa) mismatches, quantifying ITC at Risk, and sending one-click WhatsApp vendor nudges.",
    stack: "Next.js, TypeScript, Schema Validation, Firebase, WhatsApp Workflows",
    url: "https://complianceshield.cloud.run",
    caseStudyPath: "/projects/compliance-shield",
    highlight: "FY 2025–26 · Zero-upload sample demo",
    description: [
      "GST mismatches silently drain Input Tax Credit (ITC) when supplier invoices go unfiled or carry tax-rate and value gaps. Compliance Shield automates Purchase Register vs. GSTR-2B reconciliation before GSTR-3B filing and Section 16(4) deadlines.",
      "Parses books (.xlsx, .csv, .pdf, .docx) against portal returns (.json, .xlsx, .csv), flags all 5 discrepancy states including Section 16(2)(aa) ITC at Risk, and triggers one-click WhatsApp vendor follow-ups with audit-ready exports.",
    ],
    caseStudy: {
      problemAndPersona: {
        targetUser:
          "Indian SME business owners, accountants, and CA-assisted finance teams filing monthly GSTR-3B returns with 50–2,000+ supplier invoices.",
        workflowPain:
          "Teams manually run fragile Excel VLOOKUPs comparing exported Purchase Registers against portal GSTR-2B JSON/Excel files across messy merged headers, subtotal rows, and inconsistent invoice numbers — then copy-paste discrepancies into WhatsApp chats one vendor at a time.",
        costOfInaction:
          "Unfiled supplier invoices and tax-slab gaps trigger Section 16(2)(aa) credit holds, working-capital lockups, interest/penalties on over-claimed ITC, and permanent credit loss once Section 16(4) deadlines close.",
      },
      constraintsAndTradeoffs: [
        {
          scope: "v1 Shipped",
          item: "Deterministic 5-state matching & schema validation",
          rationale:
            "Guaranteed transparent, auditable mismatch tags (MATCHED, TAX_RATE_MISMATCH, AMOUNT_MISMATCH, MISSING_IN_GSTR2B, MISSING_IN_BOOKS) instead of black-box AI guesses accountants won't trust.",
        },
        {
          scope: "v1 Shipped",
          item: "One-click WhatsApp nudge drafts (human-in-the-loop)",
          rationale:
            "Zero WhatsApp Business API approval delay; lets finance leads review exact invoice wording and GSTIN before sending from their existing supplier chat.",
        },
        {
          scope: "v2 Deferred",
          item: "Direct GSP / GSTN OTP auto-sync & Tally desktop connector",
          rationale:
            "Avoided GSP licensing fees and credential security surface while validating core reconciliation workflows via file uploads and zero-upload sample data.",
        },
        {
          scope: "v2 Deferred",
          item: "Automated scheduled WhatsApp campaigns & vendor self-service portal",
          rationale:
            "Deferred until repeat filing-cycle usage validates reminder cadence and vendor response rates.",
        },
      ],
      hypothesesAndDecisions: [
        {
          bet: "Lead with rupees at risk, not raw row counts",
          rationale:
            "Finance teams prioritize follow-ups by rupee exposure. Surfacing ITC at Risk, Net Variance, Eligible ITC, and Unbooked Portal ITC instantly directs attention to the highest-impact vendors.",
        },
        {
          bet: "Zero-upload sample GST demo on first touch",
          rationale:
            "Skeptical finance managers won't upload confidential Purchase Registers on visit #1. A pre-populated interactive sandbox lets them test every risk flag and WhatsApp nudge risk-free.",
        },
        {
          bet: "Pre-match schema validation & summary-row skipping",
          rationale:
            "Dirty Tally/Busy exports break naive parsers. Filtering non-invoice sheets and subtotal rows before GSTIN matching sharply cuts false-positive mismatches.",
        },
      ],
      metricsAndOutcomes: [
        {
          label: "Sample Dataset ITC at Risk",
          value: "₹32,940",
          source: "simulated",
          note: "Sandbox FY 2025–26 Oct dataset (6 synthetic supplier invoices; not audited client revenue).",
        },
        {
          label: "Sample Net Variance Flagged",
          value: "₹21,420",
          source: "simulated",
          note: "Books ₹1,28,340 vs. GSTR-2B ₹1,06,920 across 4 discrepancy rows in the interactive demo.",
        },
        {
          label: "Sample Unbooked Portal ITC",
          value: "₹11,520",
          source: "simulated",
          note: "Illustrates missed GSTR-2B credit identified before Section 16(4) cut-off.",
        },
        {
          label: "Manual Prep vs. Guided Workflow",
          value: "5 states",
          source: "observed",
          note: "Ships deterministic classification across all 5 audit categories with .xlsx/.csv export and live Cloud Run hosting.",
        },
      ],
      nextStepsOrPostMortem: {
        statusLabel: "Active Roadmap",
        summary:
          "Validating repeat monthly reconciliation workflows with SME accountants and CA practices before layering deeper ERP and portal integrations.",
        items: [
          "Collect side-by-side timing benchmarks comparing manual Excel VLOOKUP prep vs. Compliance Shield across 3 real filing cycles.",
          "Add fuzzy invoice-number normalization (slashes, leading zeros, FY suffixes) with explicit confidence tags for manual sign-off.",
          "Build optional multi-month GSTR-2B carry-forward tracking so resolved vendor invoices automatically graduate from ITC at Risk to Eligible ITC.",
        ],
      },
    },
    userFlow: [
      { label: "Upload", sublabel: "Books & GSTR-2B", accent: "amber" },
      { label: "Parse & Extract", sublabel: "Skip summary rows", accent: "cyan" },
      { label: "GSTIN / 2B Match", sublabel: "5 audit statuses", accent: "emerald" },
      { label: "Risk Buckets", sublabel: "Sec 16(2)(aa) ITC", accent: "rose" },
      { label: "Supplier Nudge", sublabel: "WhatsApp & .csv", accent: "emerald" },
    ],
    architecture: [
      { label: "Next.js UI", sublabel: "Zero-upload demo", accent: "cyan" },
      { label: "Schema Parser", sublabel: ".xlsx / .json / .pdf", accent: "amber" },
      { label: "5-State Matcher", sublabel: "Deterministic rules", accent: "emerald" },
      { label: "Firebase Store", sublabel: "Scoped workspace", accent: "cyan" },
      { label: "Action Layer", sublabel: "Nudge draft & export", accent: "amber" },
    ],
  },
  {
    title: "Squad X",
    slug: "squad-x",
    category: "Real-Time Web App · ~150 opening-day clicks",
    summary:
      "Live player-auction platform replacing Excel spreadsheets with code-based room joins, a host-only draw wheel, and a synchronized 1–2–3 bid countdown.",
    stack: "Real-Time State, Code-Based Rooms, Vercel",
    url: "https://squadx-alpha.vercel.app",
    caseStudyPath: "/projects/squad-x",
    highlight: "~150 clicks on opening day",
    description: [
      "Modernized local sports and fantasy league player auctions (Cricket, Football, Hockey, Badminton, Kabaddi, Basketball, Esports), replacing slow Excel sheets shared over screen share or WhatsApp with a live synchronized auction floor.",
      "Combines a host-only draw wheel, three-role room access (Auctioneer, code-joined Team Owners without login, and read-only Spectators), and a synchronized 1–2–3 countdown engine that resets on every higher bid.",
    ],
    caseStudy: {
      problemAndPersona: {
        targetUser:
          "College/local sports organizers (auctioneers), team captains/owners bidding from phones or laptops, and fans/players following drafts live.",
        workflowPain:
          "Draft nights typically run on a shared Excel sheet over Zoom/Meet plus chaotic WhatsApp messages. Calculators lag behind purses, bids collide over audio lag, and spectators constantly interrupt to ask who won which player.",
        costOfInaction:
          "Disputes over late bids, accidental purse overspends, stalled draft momentum, and manual post-auction tallying that eats up the night.",
      },
      constraintsAndTradeoffs: [
        {
          scope: "v1 Shipped",
          item: "Host-only account; code-based zero-login join for owners & spectators",
          rationale:
            "For a one-hour draft night, forcing 10–20 bidders to sign up kills activation. Only the auctioneer creates an account to manage rooms and save history.",
        },
        {
          scope: "v1 Shipped",
          item: "Auctioneer-only spin wheel & bid undo control",
          rationale:
            "Keeps accidental taps from disrupting live bidding while giving hosts an escape hatch for misclicks without restarting the lot.",
        },
        {
          scope: "v2 Deferred",
          item: "Built-in voice chat & payment/entry-fee collection",
          rationale:
            "Groups already use Discord/WhatsApp/Meet for banter. Keeping v1 focused purely on the synchronized auction floor eliminated audio infra complexity and regulatory overhead.",
        },
        {
          scope: "v2 Deferred",
          item: "Public tournament discovery marketplace & player stats API",
          rationale:
            "Deferred until private draft-room reliability and repeat organizer retention are proven across multiple seasons.",
        },
      ],
      hypothesesAndDecisions: [
        {
          bet: "Three strict roles on one synchronized floor",
          rationale:
            "Separating Auctioneer (full control), Team Owner (private link + live purse + bid button), and Spectator (read-only code, owner details hidden) prevents floor clutter and protects private bid controls.",
        },
        {
          bet: "1–2–3 resettable countdown ('Going once / twice / Final call')",
          rationale:
            "Resetting the count to zero on every higher bid across connected phones and laptops mirrors a real gavel and prevents sniping disputes caused by device-clock drift.",
        },
        {
          bet: "Sport-agnostic lot model from day one",
          rationale:
            "Supporting Cricket, Football, Hockey, Badminton, Kabaddi, Basketball, and Esports using flexible player tags expands organizer reach with zero extra backend branching.",
        },
      ],
      metricsAndOutcomes: [
        {
          label: "Opening-Day Clicks",
          value: "~150",
          source: "observed",
          note: "Real organic launch-day traffic recorded when sharing Squad X for live draft rooms.",
        },
        {
          label: "Bidder Onboarding Steps",
          value: "0 logins",
          source: "observed",
          note: "Team owners claim a team via a private room link/code; spectators watch read-only with a separate code.",
        },
        {
          label: "Onboarding Funnel Drop-Off",
          value: "Not tracked",
          source: "benchmark",
          note: "Post-launch analytics instrumentation (room-create → first-bid completion) is planned for v2; no fabricated drop-off % claimed.",
        },
        {
          label: "Sports Formats Supported",
          value: "7 sports",
          source: "observed",
          note: "Cricket, Football, Hockey, Badminton, Kabaddi, Basketball, and Esports.",
        },
      ],
      nextStepsOrPostMortem: {
        statusLabel: "Active Roadmap",
        summary:
          "Live at squadx-alpha.vercel.app. Next focus is lightweight funnel instrumentation and organizer replay value.",
        items: [
          "Instrument event funnel (room created → owners joined → first lot sold → auction completed) to measure real drop-off between setup and draft night.",
          "Add CSV/JSON player-pool import and one-click post-auction summary poster export for Instagram/WhatsApp group sharing.",
          "Explore spectator reactions and live ticker highlights without crowding the bidding controls.",
        ],
      },
    },
    userFlow: [
      { label: "Create Room", sublabel: "Host sets purses", accent: "amber" },
      { label: "Share Codes", sublabel: "Owner & spectator", accent: "cyan" },
      { label: "Draw Wheel", sublabel: "Host-only trigger", accent: "amber" },
      { label: "1–2–3 Bidding", sublabel: "Resets on higher bid", accent: "emerald" },
      { label: "Save History", sublabel: "Dated auction log", accent: "cyan" },
    ],
    architecture: [
      { label: "Host Console", sublabel: "Account-gated desk", accent: "amber" },
      { label: "Code Join Gate", sublabel: "0-login owner links", accent: "cyan" },
      { label: "Countdown Sync", sublabel: "No clock drift", accent: "emerald" },
      { label: "Role Filter", sublabel: "Read-only spectators", accent: "cyan" },
      { label: "Result Ledger", sublabel: "Purse & lot archive", accent: "amber" },
    ],
  },
  {
    title: "GroVize Merchant",
    slug: "grovize-merchant",
    badge: "Post-Mortem Case Study",
    category: "B2B SaaS · Inventory & Billing (Post-Mortem)",
    summary:
      "Desktop-web operational hub helping Kirana shopkeepers manage inventory and run digital billing — documented as an honest post-mortem on merchant adoption.",
    stack: "Low-Code Development, AI Logic Integration, Vercel",
    url: "https://gro-vize-frontend.vercel.app/",
    caseStudyPath: "/projects/grovize-merchant",
    highlight: "30+ in-person merchant interviews",
    description: [
      "Built a full-stack inventory management and digital billing application for neighborhood Kirana shopkeepers, grounded in primary field research with 30+ retailers and cafe owners.",
      "GroVize did not scale into a live commercial business; it is preserved here as a structured Product Management post-mortem covering adoption friction, distribution costs, and unit economics.",
    ],
    caseStudy: {
      problemAndPersona: {
        targetUser:
          "Neighborhood Kirana shopkeepers and small cafe owners managing 200–1,500 SKUs via paper khata ledgers, mental recall, and fragmented calculator bills.",
        workflowPain:
          "Stockouts go unnoticed until customers ask, expired inventory leaks margin silently, and counter billing slows down during peak evening rush hours.",
        costOfInaction:
          "Unmeasured monthly inventory shrinkage, lost repeat sales from stockouts, and zero structured sales history for restocking or micro-credit.",
      },
      constraintsAndTradeoffs: [
        {
          scope: "v1 Shipped",
          item: "Desktop-web billing & basic SKU stock counter",
          rationale:
            "Shipped fast via low-code + AI-assisted workflows in under 60 days to validate whether merchants would actually enter daily bills digitally.",
        },
        {
          scope: "v2 Deferred",
          item: "Barcode scanner hardware, GST filing & distributor auto-PO",
          rationale:
            "Intentionally scoped out until daily active billing habit was proven without costly counter hardware.",
        },
        {
          scope: "Constraint",
          item: "Bootstrapped solo execution with zero external funding",
          rationale:
            "Limited field-onboarding bandwidth forced reliance on high-density student/residential corridors rather than city-wide sales teams.",
        },
      ],
      hypothesesAndDecisions: [
        {
          bet: "Solve B2B counter billing first, then layer B2C marketplace demand",
          rationale:
            "Hypothesis: if merchants digitize live stock via billing, GroVize Mart gets accurate local inventory automatically without manual catalog uploads.",
        },
        {
          bet: "Rapid low-code/AI MVP over custom native Android POS",
          rationale:
            "Prioritized learning velocity over polish — better to discover behavior friction in weeks than burn months on an offline-first native app.",
        },
      ],
      metricsAndOutcomes: [
        {
          label: "Primary Interviews Conducted",
          value: "30+",
          source: "observed",
          note: "In-person discovery interviews with local Kirana shopkeepers, cafe owners, and early end users.",
        },
        {
          label: "Ecosystem Discovery Reach",
          value: "200+",
          source: "observed",
          note: "Combined local retailers, cafe owners, and early users reached during GroVize validation (non-revenue discovery cohort).",
        },
        {
          label: "MVP Time-to-Beta",
          value: "< 60 days",
          source: "observed",
          note: "First working billing workflow shipped rapidly using AI-assisted low-code tooling.",
        },
        {
          label: "Commercial Status",
          value: "Discontinued",
          source: "observed",
          note: "Did not reach sustainable retention or unit economics; preserved as a transparent post-mortem.",
        },
      ],
      nextStepsOrPostMortem: {
        statusLabel: "Post-Mortem Learnings",
        summary:
          "GroVize Merchant did not survive past early pilot validation. The core problem (leakage) was real, but switching cost at a busy Kirana counter outweighed software value for a solo bootstrapped build.",
        items: [
          "Desktop-web mismatch: shopkeepers needed one-handed mobile/offline counter speed during peak rush, not a laptop/browser tab.",
          "Habit & cataloging barrier: digitizing 500+ unbarcoded local SKUs required more hands-on onboarding hours than unit economics could support.",
          "Interview vs. behavior gap: merchants agreed inventory leakage hurt in interviews, yet reverted to paper khata within days when queues formed.",
          "Transferable lesson applied to Compliance Shield & Squad X: build single-session, zero-setup value wedges that fit existing habits (WhatsApp nudges, room codes) rather than asking users to migrate entire daily operations on day one.",
        ],
      },
    },
    userFlow: [
      { label: "Store Setup", sublabel: "Manual onboarding", accent: "amber" },
      { label: "SKU Entry", sublabel: "Cataloging friction", accent: "rose" },
      { label: "Digital Bill", sublabel: "Desktop-web counter", accent: "cyan" },
      { label: "Stock Adjust", sublabel: "Leakage tracking", accent: "emerald" },
      { label: "Pilot Review", sublabel: "Post-mortem exit", accent: "amber" },
    ],
    architecture: [
      { label: "React Web App", sublabel: "Desktop browser UI", accent: "cyan" },
      { label: "Low-Code Core", sublabel: "Rapid MVP flows", accent: "amber" },
      { label: "AI Rules Layer", sublabel: "Billing helpers", accent: "emerald" },
      { label: "Stock Ledger", sublabel: "SKU state tracking", accent: "cyan" },
      { label: "Vercel Hosting", sublabel: "Pilot archive", accent: "amber" },
    ],
  },
  {
    title: "GroVize Mart — Hyperlocal Marketplace Prototype",
    slug: "grovize-mart",
    badge: "Post-Mortem Case Study",
    category: "B2C Marketplace · Mobile-First UX (Post-Mortem)",
    summary:
      "Customer-facing hyperlocal ordering prototype built to pair with GroVize Merchant — exploring mobile-first discovery from nearby stores.",
    stack: "UI Architecture & Product Thinking, Figma (Design)",
    url: "https://gro-vize-mart.vercel.app/",
    caseStudyPath: "/projects/grovize-mart",
    description: [
      "Architected a customer-facing hyperlocal ordering interface enabling users to discover and order from nearby neighborhood retailers with a responsive, mobile-first UX.",
      "Documented alongside GroVize Merchant as a post-mortem on two-sided marketplace cold-start complexity.",
    ],
    caseStudy: {
      problemAndPersona: {
        targetUser:
          "Urban students and high-rise residents wanting quick everyday deliveries from trusted local Kirana stores instead of waiting or paying high quick-commerce markups.",
        workflowPain:
          "Ordering from a neighborhood store meant calling or texting vague lists over WhatsApp with no price transparency, live stock check, or order status.",
        costOfInaction:
          "Customers defaulted to well-funded quick-commerce apps, eroding repeat demand from independent neighborhood retailers.",
      },
      constraintsAndTradeoffs: [
        {
          scope: "v1 Shipped",
          item: "Mobile-first browsing & cart prototype (UI + core flow)",
          rationale:
            "Tested buyer comprehension and ordering flow rapidly without hiring delivery riders or building payment escrow.",
        },
        {
          scope: "v2 Deferred",
          item: "Live rider tracking, payment gateway & inventory webhook sync",
          rationale:
            "Dependent on Merchant MVP adoption — building supply-side fulfillment infra before repeat store usage would be premature optimization.",
        },
      ],
      hypothesesAndDecisions: [
        {
          bet: "Mirror familiar quick-commerce UX to minimize learning curve",
          rationale:
            "Users compare every local ordering screen against Blinkit/Zepto. Familiar mobile-first card patterns kept cognitive load low during testing.",
        },
        {
          bet: "Validate consumer pull in parallel with Merchant MVP",
          rationale:
            "Used clickable prototypes to test whether local residents actually preferred their known Kirana store once browsing was digital.",
        },
      ],
      metricsAndOutcomes: [
        {
          label: "Marketplace Stage",
          value: "Prototype",
          source: "observed",
          note: "Customer-facing frontend prototype deployed on Vercel; never launched paid fulfillment logistics.",
        },
        {
          label: "Live Order Volume",
          value: "N/A (No GMV)",
          source: "observed",
          note: "No live production transactions processed; explicitly noted so prototype isn't confused with an operating marketplace.",
        },
        {
          label: "Ecosystem Discovery Cohort",
          value: "200+",
          source: "observed",
          note: "Shared discovery pool across GroVize local residents, students, and merchants.",
        },
      ],
      nextStepsOrPostMortem: {
        statusLabel: "Post-Mortem Learnings",
        summary:
          "GroVize Mart exposed the classic two-sided cold-start trap: building both consumer demand and merchant inventory digitization simultaneously diluted focus.",
        items: [
          "Supply-dependent failure mode: without rock-solid real-time stock from GroVize Merchant, every consumer order risked out-of-stock cancellations.",
          "Unit-economics squeeze: matching 10-minute quick-commerce expectations without dark-store density or venture subsidies was structurally unsustainable.",
          "Key PM takeaway: validate single-player utility first (like Squad X rooms or Compliance Shield GST checks) before attempting two-sided marketplaces.",
        ],
      },
    },
    userFlow: [
      { label: "Discover Store", sublabel: "Nearby Kirana", accent: "cyan" },
      { label: "Browse SKUs", sublabel: "Mobile-first cards", accent: "amber" },
      { label: "Build Cart", sublabel: "Quantity & totals", accent: "emerald" },
      { label: "Order Preview", sublabel: "No live checkout", accent: "rose" },
      { label: "Post-Mortem", sublabel: "Cold-start lesson", accent: "amber" },
    ],
    architecture: [
      { label: "Mobile Web UI", sublabel: "Responsive views", accent: "cyan" },
      { label: "Figma System", sublabel: "Prototype flows", accent: "amber" },
      { label: "Cart State", sublabel: "Client-side state", accent: "emerald" },
      { label: "Merchant Gap", sublabel: "No live stock feed", accent: "rose" },
      { label: "Vercel Static", sublabel: "Prototype host", accent: "cyan" },
    ],
  },
  {
    title: "GroVize - Official website",
    slug: "grovize-website",
    badge: "Post-Mortem Case Study",
    category: "Brand & Lead Generation · Web (Post-Mortem)",
    summary:
      "Official narrative and lead-capture landing page built to communicate the GroVize thesis to incubators, mentors, and early beta testers.",
    stack: "No-Code CMS, Webflow (Development)",
    url: "https://grovize.in/",
    caseStudyPath: "/projects/grovize-website",
    description: [
      "Delivered a crisp landing page translating GroVize's hyperlocal SaaS and marketplace narrative for stakeholder outreach, incubator conversations, and early beta signups.",
      "Retained as part of the GroVize post-mortem archive illustrating go-to-market messaging and rapid no-code delivery.",
    ],
    caseStudy: {
      problemAndPersona: {
        targetUser:
          "Early-stage mentors, college incubators, prospective technical collaborators, and curious beta retailers evaluating GroVize from a cold link.",
        workflowPain:
          "Pitching a dual-platform B2B+B2C retail thesis purely over WhatsApp messages or slide PDFs lost context and lowered credibility during outreach.",
        costOfInaction:
          "Slower discovery callbacks and fragmented explanations of how Merchant MVP and Mart fit together.",
      },
      constraintsAndTradeoffs: [
        {
          scope: "v1 Shipped",
          item: "Static narrative landing page + lead-capture copy via Webflow/no-code",
          rationale:
            "Shipped in days to keep engineering focus on the Merchant MVP instead of over-building a custom marketing CMS.",
        },
        {
          scope: "v2 Deferred",
          item: "Self-serve merchant onboarding portal, blog CMS & pricing calculator",
          rationale:
            "Premature before locking in a repeatable acquisition channel and validated pricing tier.",
        },
      ],
      hypothesesAndDecisions: [
        {
          bet: "Lead with the concrete Kirana leakage story instead of generic 'AI SaaS' buzzwords",
          rationale:
            "Grounded problem framing earns faster trust with Indian operators and incubators who see dozens of abstract pitch decks.",
        },
        {
          bet: "Ship fast on no-code tooling for messaging iteration",
          rationale:
            "Allowed rewriting positioning lines after field interviews without touching production app deployments.",
        },
      ],
      metricsAndOutcomes: [
        {
          label: "Deployment Status",
          value: "Live Archive",
          source: "observed",
          note: "Deployed at grovize.in as a static narrative reference.",
        },
        {
          label: "Paid Acquisition / Revenue",
          value: "₹0 (Bootstrapped)",
          source: "observed",
          note: "Built strictly for organic incubator, mentor, and beta outreach with zero paid ad spend.",
        },
        {
          label: "Outreach Conversion Rate",
          value: "Not tracked",
          source: "benchmark",
          note: "No automated analytics funnel attached during the early outreach sprint; reported honestly without estimates.",
        },
      ],
      nextStepsOrPostMortem: {
        statusLabel: "Post-Mortem Learnings",
        summary:
          "The landing page succeeded at communicating the thesis cleanly, but messaging polish cannot compensate for weak counter-level product retention.",
        items: [
          "Lesson learned: a crisp pitch page creates top-of-funnel interest, not product-market fit — measure repeat usage before optimizing marketing polish.",
          "Reusable skill carried forward: structured landing-page storytelling now powers both Compliance Shield and Squad X launch narratives and walkthrough videos.",
        ],
      },
    },
    userFlow: [
      { label: "Cold Visit", sublabel: "Mentor / incubator", accent: "cyan" },
      { label: "Problem Hook", sublabel: "Kirana leakage", accent: "amber" },
      { label: "Thesis View", sublabel: "Merchant + Mart", accent: "emerald" },
      { label: "Beta CTA", sublabel: "Outreach prompt", accent: "cyan" },
      { label: "Feedback Loop", sublabel: "Copy iteration", accent: "amber" },
    ],
    architecture: [
      { label: "Static Site", sublabel: "grovize.in", accent: "cyan" },
      { label: "No-Code CMS", sublabel: "Fast text edits", accent: "amber" },
      { label: "Narrative Grid", sublabel: "B2B + B2C story", accent: "emerald" },
      { label: "Lead Capture", sublabel: "Manual follow-up", accent: "cyan" },
      { label: "Archive State", sublabel: "Reference link", accent: "amber" },
    ],
  },
];

export interface PmWorkflowStage {
  index: string;
  stage: string;
  tagline: string;
  description: string;
  proofLabel: string;
  proofPath: string;
  secondaryProofLabel?: string;
  secondaryProofPath?: string;
  practices: string[];
  accent: "amber" | "cyan" | "emerald" | "rose";
}

export const pmWorkflow: PmWorkflowStage[] = [
  {
    index: "01",
    stage: "Discovery",
    tagline: "Observe workflows before writing specs",
    description:
      "Sit with operators to map manual workarounds, spreadsheet bottlenecks, and switching costs — separating stated annoyance from real behavior.",
    proofLabel: "GroVize: 30+ Kirana interviews",
    proofPath: "/projects/grovize-merchant",
    secondaryProofLabel: "Compliance Shield",
    secondaryProofPath: "/projects/compliance-shield",
    practices: [
      "In-person operator interviews",
      "Workflow & friction mapping",
      "Persona & cost-of-inaction framing",
    ],
    accent: "amber",
  },
  {
    index: "02",
    stage: "PRD",
    tagline: "Scope ruthlessly with explicit non-goals",
    description:
      "Translate fuzzy problems into tight specs with P0–P2 user stories, edge-case tables, acceptance criteria, and transparent RICE trade-offs.",
    proofLabel: "Compliance Shield v2 PRD",
    proofPath: "/artifacts/compliance-shield-v2-prd",
    secondaryProofLabel: "RICE Matrix",
    secondaryProofPath: "/artifacts/rice-prioritization-teardown",
    practices: [
      "PRDs & Gherkin acceptance criteria",
      "RICE & MoSCoW prioritization",
      "v1 vs. v2 scope defense",
    ],
    accent: "cyan",
  },
  {
    index: "03",
    stage: "Prototype",
    tagline: "Ship testable wedges, not slide decks",
    description:
      "Build working zero-setup demos and production MVPs fast using React, TypeScript, Figma, and AI-assisted workflows so users react to real software.",
    proofLabel: "Compliance Shield sandbox",
    proofPath: "/projects/compliance-shield",
    secondaryProofLabel: "Squad X draft rooms",
    secondaryProofPath: "/projects/squad-x",
    practices: [
      "Zero-upload sandboxes & flows",
      "Rapid prototyping (React / Figma)",
      "Code-based low-friction onboarding",
    ],
    accent: "emerald",
  },
  {
    index: "04",
    stage: "Measure & Iterate",
    tagline: "Keep metrics honest & learn from failure",
    description:
      "Label real vs. simulated metrics clearly, instrument release gates and rollout phases, and document failed bets candidly as reusable post-mortems.",
    proofLabel: "GroVize post-mortem",
    proofPath: "/projects/grovize-merchant",
    secondaryProofLabel: "Squad X (~150 day-1 clicks)",
    secondaryProofPath: "/projects/squad-x",
    practices: [
      "North Star & guardrail metrics",
      "Phased pilot rollout & exit gates",
      "Structured post-mortem write-ups",
    ],
    accent: "amber",
  },
];

export const skills = {
  productManagement: [
    "Product Requirements Documents (PRDs)",
    "RICE & MoSCoW Prioritization",
    "User Discovery & Workflow Mapping",
    "Success Metrics & Pilot Rollout Plans",
    "Competitive Teardowns & Post-Mortems",
    "Agile Execution & Scope Trade-offs",
  ],
  technicalStack: [
    "Rapid Prototyping (React, TypeScript, Vite)",
    "Schema Validation & Deterministic Rules",
    "Firebase & Client-Side State Sync",
    "AI-Assisted Building (Cursor / Bolt / v0)",
  ],
  tools: [
    "Figma (Flows & Wireframes)",
    "Vercel & Cloud Run Deployment",
    "Webflow & Low-Code Prototyping",
  ],
  softSkills: [
    "Operator Interviewing & B2B Discovery",
    "Stakeholder Clarity (PRDs & Trade-offs)",
  ],
};

export const awards = [
  "Elite 250 — AICTE Ideas College Contest Tournament (2025). Led cross-functional strategy under high-pressure match conditions, demonstrating decisive leadership and performance ownership.",
  "State Gold — Taekwondo State-Level Championship. Self-driven discipline, goal-setting, and resilience — core traits applied to product and startup execution.",
];
