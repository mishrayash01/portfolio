/**
 * Single source of truth for Yash Mishra's identity, contact details,
 * location, canonical URLs, and external link registry.
 */

export const SITE_CONSTANTS = {
  name: "Yash Mishra",
  title: "Builder & Engineer",
  location: "Delhi, India",
  locationWorkMode: "Delhi, India · Open to Hybrid / Remote",
  email: "yashmishra1102005@gmail.com",
  phone: "+91 8840222181",
  phoneHref: "tel:+918840222181",
  educationPrimary: {
    degree: "Bachelor of Technology (B.Tech) — Information Technology",
    institution: "Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad",
  },
  educationSecondary: {
    degree: "Intermediate — Science (PCM)",
    institution: "Montfort Inter College, Lucknow",
    year: "2024",
  },
  canonicalOrigin: "https://portfolio-navy-chi-383nn8ane7.vercel.app",
  alternateMirrorUrl: "https://yashmishra.cloud.run",
  githubUrl: "https://github.com/mishrayash01",
  githubHandle: "@mishrayash01",
  linkedinUrl: "https://www.linkedin.com/in/yash-mishra-b90782332/",
  linkedinHandle: "yash-mishra-b90782332",
  summary:
    "Builder & Engineer turning messy B2B workflows into shipped 0→1 products — combining operator discovery (30+ in-person interviews), PRDs and RICE prioritization, rapid prototyping, and honest post-mortem analysis.",
} as const;

export type ExternalLinkStatus =
  | "public-live"
  | "archive-post-mortem"
  | "auth-gated-feature"
  | "profile";

export interface ExternalLinkRegistryEntry {
  label: string;
  url: string;
  status: ExternalLinkStatus;
  note: string;
}

/**
 * Audited external URL registry.
 *
 * Flagged auth-gated / opt-in destinations:
 * - Compliance Shield: Public landing + sample data work without login; saving
 *   private multi-month workspaces uses optional account auth.
 * - Squad X: Auctioneer/Host desk requires account login to create/save rooms;
 *   Team Owners and Spectators join via room code with zero login.
 * - LinkedIn: Profile URL may trigger a login wall for unauthenticated crawlers
 *   or headless link checkers (expected HTTP 999 / auth redirect).
 */
export const EXTERNAL_LINK_REGISTRY: ExternalLinkRegistryEntry[] = [
  {
    label: "Compliance Shield",
    url: "https://complianceshield.cloud.run",
    status: "auth-gated-feature",
    note: "Live B2B app; sample demo & info are public, workspace save uses optional auth.",
  },
  {
    label: "Squad X",
    url: "https://squadx-alpha.vercel.app",
    status: "auth-gated-feature",
    note: "Live draft app; host creates rooms with login, owners/spectators join by code (0 login).",
  },
  {
    label: "GroVize Merchant MVP",
    url: "https://gro-vize-frontend.vercel.app/",
    status: "archive-post-mortem",
    note: "Discontinued MVP preserved as a Product Management post-mortem reference.",
  },
  {
    label: "GroVize Mart Prototype",
    url: "https://gro-vize-mart.vercel.app/",
    status: "archive-post-mortem",
    note: "Hyperlocal ordering prototype preserved as part of the GroVize post-mortem.",
  },
  {
    label: "GroVize Official Website",
    url: "https://grovize.in/",
    status: "archive-post-mortem",
    note: "Static landing-page archive preserved alongside the GroVize post-mortem.",
  },
  {
    label: "GitHub Profile",
    url: SITE_CONSTANTS.githubUrl,
    status: "profile",
    note: "Public GitHub profile.",
  },
  {
    label: "LinkedIn Profile",
    url: SITE_CONSTANTS.linkedinUrl,
    status: "auth-gated-feature",
    note: "Public profile; LinkedIn often gates automated/unauthenticated requests behind login.",
  },
];
