export type ArtifactType = "PRD" | "Teardown & RICE Matrix";

export interface ArtifactTocItem {
  id: string;
  label: string;
  shortIndex: string;
}

export interface PrdUserStory {
  id: string;
  priority: "P0" | "P1" | "P2";
  persona: string;
  story: string;
  acceptanceCriteria: string[];
}

export interface PrdEdgeCase {
  scenario: string;
  risk: "High" | "Medium" | "Low";
  systemBehavior: string;
  fallback: string;
}

export interface PrdMetric {
  category: "North Star" | "Adoption" | "Quality" | "Guardrail";
  metric: string;
  target: string;
  measurement: string;
}

export interface PrdRolloutPhase {
  phase: string;
  window: string;
  audience: string;
  goals: string[];
  exitCriteria: string;
}

export interface ComplianceShieldPrdContent {
  meta: {
    owner: string;
    version: string;
    status: string;
    targetWindow: string;
    relatedCaseStudyPath: string;
    relatedCaseStudyLabel: string;
    lastUpdated: string;
  };
  executiveSummary: string[];
  problemStatement: {
    summary: string;
    persona: string;
    workflowPain: string;
    costOfInaction: string;
  };
  goals: string[];
  nonGoals: string[];
  userStories: PrdUserStory[];
  functionalScope: {
    title: string;
    details: string;
    tag: string;
  }[];
  edgeCases: PrdEdgeCase[];
  successMetrics: PrdMetric[];
  rolloutPlan: PrdRolloutPhase[];
  openQuestions: {
    question: string;
    owner: string;
    decisionNeededBy: string;
  }[];
}

export interface RiceCriteriaRow {
  factor: "Reach" | "Impact" | "Confidence" | "Effort";
  definition: string;
  scale: string;
  rationale: string;
}

export interface RiceItem {
  id: string;
  initiative: string;
  theme: "Matching Accuracy" | "Action Workflow" | "ERP & Data Sync" | "Trust & Retention";
  reach: number; // active monthly SME accounts / filing cycles impacted per quarter
  impact: 0.25 | 0.5 | 1 | 2 | 3; // RICE standard scale
  confidence: 50 | 80 | 100; // percentage
  effort: number; // person-months
  tier: "Ship Now" | "Next Cycle" | "Defer";
  rationale: string;
  evidenceStatus: "Observed feedback" | "Hypothesis";
}

export interface TeardownComparisonRow {
  dimension: string;
  manualExcel: string;
  legacyErpPlugin: string;
  enterpriseGsp: string;
  complianceShield: string;
}

export interface RiceTeardownContent {
  meta: {
    owner: string;
    version: string;
    status: string;
    targetWindow: string;
    relatedCaseStudyPath: string;
    relatedCaseStudyLabel: string;
    lastUpdated: string;
  };
  teardownContext: string[];
  strengthsAndGaps: {
    kind: "What Works Well" | "Friction / Gap Found";
    area: string;
    finding: string;
  }[];
  competitiveMatrix: TeardownComparisonRow[];
  scoringFormula: string;
  scoringNote: string;
  criteria: RiceCriteriaRow[];
  riceItems: RiceItem[];
  sequencingTakeaways: string[];
}

export interface ArtifactEntry {
  slug: string;
  index: string;
  type: ArtifactType;
  title: string;
  subtitle: string;
  summary: string;
  readingTime: string;
  status: string;
  version: string;
  tags: string[];
  relatedCaseStudyPath: string;
  relatedCaseStudyLabel: string;
  toc: ArtifactTocItem[];
  markdownSource: string;
}

export const complianceShieldPrd: ComplianceShieldPrdContent = {
  meta: {
    owner: "Yash Mishra (Product Lead)",
    version: "v2.0 Draft",
    status: "Ready for Pilot Review",
    targetWindow: "Q2 2027 (6-week pilot cycle)",
    relatedCaseStudyPath: "/projects/compliance-shield",
    relatedCaseStudyLabel: "Compliance Shield Case Study",
    lastUpdated: "January 2027",
  },
  executiveSummary: [
    "Compliance Shield v1 validated deterministic 5-state reconciliation between messy Purchase Register exports and portal GSTR-2B files, paired with Section 16(2)(aa) ITC-at-Risk bucketing and human-in-the-loop WhatsApp vendor nudges.",
    "v2 narrows the gap between finding mismatches and closing them across real monthly filing cycles. Rather than adding bloated ERP integrations or automated bot messaging prematurely, v2 focuses on three high-leverage upgrades: fuzzy invoice-number normalization with transparent confidence tags, multi-month GSTR-2B carry-forward tracking, and a structured pilot timing harness.",
  ],
  problemStatement: {
    summary:
      "SME accountants still spend the final 48–72 hours before GSTR-3B filing manually matching invoices across inconsistent formats — and then lose track of unresolved supplier invoices once a filing month closes.",
    persona:
      "Indian SME accountants, solo business owners, and CA-firm junior associates managing 50–2,000+ supplier invoices per GSTIN monthly.",
    workflowPain:
      "Invoice numbers rarely match verbatim between Tally/Busy exports and supplier portal filings (e.g., 'INV/25-26/0042' vs. 'INV-42'). Furthermore, when a vendor promises to upload a missing invoice next month, teams track the pending credit in ad-hoc Excel tabs or WhatsApp threads and forget to reclaim it before Section 16(4) deadlines.",
    costOfInaction:
      "False-positive mismatches waste hours chasing compliant vendors, while unrecovered pending credits silently convert into permanent working-capital loss once statutory filing cut-offs pass.",
  },
  goals: [
    "Cut false-positive 'MISSING_IN_GSTR2B' / 'MISSING_IN_BOOKS' pairs caused by invoice-number formatting differences (slashes, dashes, leading zeros, FY prefixes) without hiding match logic.",
    "Track unresolved ITC-at-Risk invoices across consecutive monthly GSTR-2B runs so resolved supplier invoices automatically graduate into Eligible ITC.",
    "Generate a clean, audit-ready reconciliation diff (.xlsx / .csv) recording original invoice IDs, normalized match keys, and human sign-off status.",
    "Measure real side-by-side time saved vs. manual Excel VLOOKUP prep across 3 pilot filing cycles using anonymized timing logs.",
  ],
  nonGoals: [
    "Direct GSTN / GSP live OTP auto-sync — deferred to v3 to avoid GSP licensing fees and credential security surface during early pilot validation.",
    "Fully automated bulk WhatsApp Business API campaigns — keeping human-in-the-loop review avoids API template delays and prevents embarrassing vendor messages on false positives.",
    "Full bookkeeping, invoicing, or GSTR-3B filing submission — Compliance Shield stays a focused pre-filing reconciliation and ITC-recovery wedge.",
    "Black-box LLM matching decisions — every match must cite deterministic normalization rules an accountant can explain during a GST audit.",
  ],
  userStories: [
    {
      id: "US-01",
      priority: "P0",
      persona: "SME Accountant",
      story:
        "As an accountant, I want formatting variants of the same invoice number (like 'INV/0042' and 'INV-42') suggested as 'Probable Match — Review' so I don't waste time messaging compliant suppliers.",
      acceptanceCriteria: [
        "Given same Supplier GSTIN and taxable value within ₹2 tolerance, stripped alphanumeric + leading-zero normalization surfaces a 'SUGGESTED_MATCH' state.",
        "Original raw strings from both Purchase Register and GSTR-2B remain visible side-by-side.",
        "Accountant can Confirm (promotes to MATCHED) or Reject (keeps separate mismatch states) in one click; action is logged in the export.",
        "Zero silent auto-merging: unconfirmed suggestions are never silently included in Eligible ITC.",
      ],
    },
    {
      id: "US-02",
      priority: "P0",
      persona: "Business Owner / Finance Lead",
      story:
        "As a business owner, I want missing supplier invoices flagged in October to carry forward into November's reconciliation run so I can verify whether the vendor actually filed them.",
      acceptanceCriteria: [
        "Unresolved 'MISSING_IN_GSTR2B' rows persist in a scoped 'Pending Recovery' ledger tagged with originating tax period and rupee ITC at Risk.",
        "When a subsequent GSTR-2B upload contains a matching GSTIN + invoice key, the item moves to 'Recovered — Claimable' and highlights the recovered rupee total.",
        "Invoices approaching the statutory Section 16(4) cut-off window surface an explicit aging badge (60d / 90d / 180d+).",
      ],
    },
    {
      id: "US-03",
      priority: "P1",
      persona: "CA Firm Reviewer",
      story:
        "As a CA reviewer checking multiple client GSTINs, I want one-click .xlsx/.csv export preserving original row values, audit status, normalization rule used, and sign-off timestamp.",
      acceptanceCriteria: [
        "Export splits clean summary KPIs (Eligible ITC, ITC at Risk, Recovered ITC, Unbooked Portal ITC) from line-item reconciliation rows.",
        "Includes a 'Match Rule' column (EXACT, NORMALIZED_INV_REVIEWED, MANUAL_OVERRIDE) for audit traceability.",
        "Exports execute client-side without uploading confidential books to third-party storage unless workspace sync is opted in.",
      ],
    },
    {
      id: "US-04",
      priority: "P1",
      persona: "SME Accountant",
      story:
        "As an accountant following up with a late supplier, I want a single consolidated WhatsApp nudge draft grouping all pending invoices for that GSTIN instead of sending 6 separate texts.",
      acceptanceCriteria: [
        "Groups all open 'MISSING_IN_GSTR2B' and 'AMOUNT_MISMATCH' rows by supplier GSTIN.",
        "Generates a copyable / wa.me deep-link message listing invoice numbers, dates, taxable amounts, and total ITC held up.",
        "Requires explicit user click to copy or open WhatsApp — zero automated sending.",
      ],
    },
    {
      id: "US-05",
      priority: "P2",
      persona: "Product Evaluator / Prospect",
      story:
        "As a first-time visitor, I want to test suggested fuzzy matches and carry-forward recovery inside the zero-upload sample GST sandbox before uploading my company files.",
      acceptanceCriteria: [
        "Sample dataset includes at least 2 intentional formatting mismatches (e.g., slash/zero difference) and 1 carry-forward recovery example.",
        "Clearly labeled 'Sandbox / Synthetic Data' so prospects never confuse sample rupees with live client figures.",
      ],
    },
  ],
  functionalScope: [
    {
      tag: "Core Engine",
      title: "Deterministic Normalization Pipeline",
      details:
        "Applies ordered rules before flagging MISSING: uppercase → strip whitespace → strip FY token suffixes ('25-26', '2025-26') → strip delimiters ('/', '-', '_') → strip leading zeros per numeric segment. Every match records the exact rule applied.",
    },
    {
      tag: "Ledger State",
      title: "Multi-Month Carry-Forward Store",
      details:
        "Persists only open mismatch fingerprints (hashed/scoped by workspace + tax period) across monthly runs so accountants can measure ITC recovery without retaining raw multi-sheet Excel blobs by default.",
    },
    {
      tag: "Audit UI",
      title: "Side-by-Side Review Queue",
      details:
        "Dedicated filter pill for 'Needs Review' suggested matches showing raw Books vs. raw Portal strings, rupee delta, and Confirm / Reject controls with keyboard shortcuts (A / R / J / K).",
    },
    {
      tag: "Communication",
      title: "Supplier-Grouped WhatsApp Drafts",
      details:
        "Consolidates pending invoices by GSTIN, sums total ITC at Risk per supplier, and formats a polite, concise message ready for copy or WhatsApp deep link.",
    },
  ],
  edgeCases: [
    {
      scenario: "Duplicate invoice number across two different financial years (e.g., 'INV-01' in FY24–25 and FY25–26)",
      risk: "High",
      systemBehavior:
        "Invoice key combines GSTIN + normalized invoice number + FY bucket derived from invoice date. Cross-FY duplicates never auto-pair.",
      fallback: "Flag as separate records with warning icon 'Duplicate Inv # across FY'.",
    },
    {
      scenario: "Credit Notes (CDNR) mixed inside Purchase Register or GSTR-2B",
      risk: "High",
      systemBehavior:
        "Detect document type column ('CN' / 'DN' / negative taxable value) and isolate into net-reversal math instead of pairing against regular positive B2B invoices.",
      fallback: "Move unparseable negative rows into 'Manual Review — Credit/Debit Note' bucket.",
    },
    {
      scenario: "Merged Tally / Busy headers & footer 'Grand Total' rows",
      risk: "Medium",
      systemBehavior:
        "Pre-match schema validator detects non-GSTIN summary rows, blank invoice numbers, and repeated column headers inside print-exported sheets and skips them automatically.",
      fallback: "Report skipped row count transparently in a collapsible import log ('14 non-invoice rows ignored').",
    },
    {
      scenario: "Reverse Charge Mechanism (RCM) invoices present in books",
      risk: "Medium",
      systemBehavior:
        "Respect RCM flag ('Y' / 'Yes') so RCM lines aren't falsely flagged as supplier-missing ITC at Risk.",
      fallback: "Surface separate informational badge 'RCM — Self-assessed'.",
    },
    {
      scenario: "Rounding differences of ₹1–₹2 between Books and GSTR-2B",
      risk: "Low",
      systemBehavior:
        "Configurable tolerance threshold (default ₹2 total tax delta) classifies tiny rounding differences as 'MATCHED (Rounded)' with exact delta retained in audit export.",
      fallback: "User can tighten tolerance to ₹0 for strict CA audits.",
    },
    {
      scenario: "Very long supplier nudge exceeding URL length limits on wa.me deep link",
      risk: "Low",
      systemBehavior:
        "If vendor has >8 pending invoices, summary WhatsApp text includes top 5 highest-rupee items plus count of remaining items.",
      fallback: "Provide one-click full table copy + .csv attachment download prompt.",
    },
  ],
  successMetrics: [
    {
      category: "North Star",
      metric: "Verified ITC Recovery Rate (within 2 filing cycles)",
      target: "≥ 40% of flagged recoverable ITC resolved (pilot target, not yet observed)",
      measurement: "Carry-forward ledger: invoices graduating from Pending → Recovered across consecutive GSTR-2B runs.",
    },
    {
      category: "Adoption",
      metric: "Reconciliation Completion Time vs. Manual Excel",
      target: "≥ 50% time reduction on 200+ invoice batches (pilot benchmark goal)",
      measurement: "Timed shadow comparison across 3 SME/CA pilot accounts (manual prep vs. tool upload → export).",
    },
    {
      category: "Quality",
      metric: "False-Positive Mismatch Reduction",
      target: "≥ 25% drop in manual 'formatting-only' mismatches",
      measurement: "Share of SUGGESTED_MATCH pairs confirmed by accountants vs. total raw mismatches.",
    },
    {
      category: "Guardrail",
      metric: "Silent Auto-Match Error Rate",
      target: "0% (strict hard requirement)",
      measurement: "Zero fuzzy matches promoted to Eligible ITC without explicit accountant confirmation.",
    },
    {
      category: "Guardrail",
      metric: "Client-Side Import Parse Failure Rate",
      target: "< 5% of uploaded real-world .xlsx / .json exports",
      measurement: "Anonymized import diagnostics counting failed schema parses (without storing invoice contents).",
    },
  ],
  rolloutPlan: [
    {
      phase: "Phase 0 — Shadow Benchmark",
      window: "Weeks 1–2",
      audience: "Internal test corpus + 3 friendly SME/CA exports (anonymized)",
      goals: [
        "Replay historical messy Tally/Busy exports through exact vs. normalized pipelines.",
        "Measure false-positive reduction and catch Credit Note / RCM edge cases before user exposure.",
      ],
      exitCriteria: "0 cross-FY collisions and ≥ 95% clean parse rate on test corpus.",
    },
    {
      phase: "Phase 1 — Closed Pilot",
      window: "Weeks 3–4",
      audience: "5–10 volunteer SME accountants (1 complete GSTR-3B filing cycle)",
      goals: [
        "Ship Review Queue, supplier-grouped WhatsApp drafts, and audit-rule export columns.",
        "Observe live drop-offs between upload, mismatch review, and WhatsApp follow-up.",
      ],
      exitCriteria: "At least 60% of pilot accounts complete a full cycle and confirm time saved vs. prior month.",
    },
    {
      phase: "Phase 2 — General Release",
      window: "Weeks 5–6",
      audience: "Public complianceshield.cloud.run users + zero-upload sample demo",
      goals: [
        "Enable multi-month carry-forward ledger opt-in and update interactive sample sandbox.",
        "Roll back automatically to v1 exact-only matcher behind feature flag if any audit discrepancy is reported.",
      ],
      exitCriteria: "Zero critical accuracy regressions across 14 days post-launch.",
    },
  ],
  openQuestions: [
    {
      question: "Should carry-forward data live locally (IndexedDB) by default or sync to Firebase for multi-device CA teams?",
      owner: "Product + Engineering",
      decisionNeededBy: "Before Phase 1 pilot kickoff",
    },
    {
      question: "What tolerance threshold default (₹1 vs. ₹2 vs. ₹5) do practicing CAs prefer before flagging AMOUNT_MISMATCH?",
      owner: "Product Discovery (CA interviews)",
      decisionNeededBy: "End of Phase 0",
    },
    {
      question: "At what repeat-monthly volume does GSP API licensing beat manual GSTR-2B JSON download in willingness-to-pay?",
      owner: "Product Strategy",
      decisionNeededBy: "Post-Phase 2 review",
    },
  ],
};

export const riceTeardown: RiceTeardownContent = {
  meta: {
    owner: "Yash Mishra (Product Lead)",
    version: "v1.0",
    status: "Active Planning Matrix",
    targetWindow: "Compliance Shield v2 Backlog (Q2–Q3 2027)",
    relatedCaseStudyPath: "/projects/compliance-shield",
    relatedCaseStudyLabel: "Compliance Shield Case Study",
    lastUpdated: "January 2027",
  },
  teardownContext: [
    "To decide what actually belongs in Compliance Shield v2 without succumbing to 'build every ERP integration' creep, I ran a concise workflow teardown comparing how Indian SMEs handle GSTR-2B reconciliation today across four options.",
    "The core insight echoes what I learned in the GroVize post-mortem: small operators abandon heavy tools that force full migration on day one. Compliance Shield wins by being a fast, transparent, zero-setup wedge between existing accounting exports and WhatsApp vendor chats.",
  ],
  strengthsAndGaps: [
    {
      kind: "What Works Well",
      area: "Leading with rupees at risk over raw row counts",
      finding:
        "Displaying ITC at Risk, Net Variance, and Unbooked Portal ITC instantly directs attention to the highest-impact suppliers — much easier for SME owners to act on than red spreadsheet cells.",
    },
    {
      kind: "What Works Well",
      area: "Zero-upload sample GST sandbox",
      finding:
        "Eliminates the #1 first-visit trust barrier: skeptical finance teams can inspect Section 16(2)(aa) flags and WhatsApp nudge wording before touching company books.",
    },
    {
      kind: "Friction / Gap Found",
      area: "Formatting-only false mismatches",
      finding:
        "Exact string matching flags 'INV/25-26/042' vs. 'INV-42' as missing. Each false positive wastes an accountant's credibility when nudging a compliant supplier.",
    },
    {
      kind: "Friction / Gap Found",
      area: "Single-month amnesia",
      finding:
        "Reconciliation is treated as a one-off snapshot. There is no lightweight memory of which missing invoices from last month were later uploaded by suppliers.",
    },
    {
      kind: "Friction / Gap Found",
      area: "Per-invoice nudge fatigue",
      finding:
        "Messaging the same vendor 5 times for 5 missing invoices creates chat clutter. Grouping nudges by supplier GSTIN dramatically lowers follow-up effort.",
    },
  ],
  competitiveMatrix: [
    {
      dimension: "Time to First Result",
      manualExcel: "45–120 min (manual cleanup + VLOOKUP)",
      legacyErpPlugin: "1–3 days (setup + license)",
      enterpriseGsp: "1–2 weeks (onboarding + OTP/API)",
      complianceShield: "< 2 min (upload or 1-click sample)",
    },
    {
      dimension: "Upfront Cost / Barrier",
      manualExcel: "Free (high error cost)",
      legacyErpPlugin: "Annual seat license",
      enterpriseGsp: "High SaaS + GSP fee",
      complianceShield: "Zero-setup wedge (no GSP lock-in)",
    },
    {
      dimension: "Audit Transparency",
      manualExcel: "Fragile formulas, hard to review",
      legacyErpPlugin: "Good, tied to one ERP",
      enterpriseGsp: "Strong compliance trail",
      complianceShield: "Deterministic 5-state tags + rule log",
    },
    {
      dimension: "Vendor Follow-Up Loop",
      manualExcel: "Manual copy-paste in WhatsApp",
      legacyErpPlugin: "Email templates only",
      enterpriseGsp: "Automated portals (low SME vendor adoption)",
      complianceShield: "1-click WhatsApp draft (fits real habit)",
    },
    {
      dimension: "Live Portal Auto-Sync",
      manualExcel: "Manual JSON/Excel download",
      legacyErpPlugin: "Partial / paid add-on",
      enterpriseGsp: "Full automated sync",
      complianceShield: "Deferred to v3 (RICE-gated)",
    },
  ],
  scoringFormula: "RICE Score = (Reach × Impact × Confidence%) ÷ Effort",
  scoringNote:
    "Reach estimates affected monthly filing workspaces per quarter (normalized to a 100-workspace planning baseline for transparent comparison — not claimed current customer count).",
  criteria: [
    {
      factor: "Reach",
      definition: "Monthly SME/CA filing workspaces expected to hit this feature in a 90-day window.",
      scale: "10 – 100 (relative baseline)",
      rationale: "Every filing cycle runs normalization and grouping; niche integrations affect only a subset of ERPs.",
    },
    {
      factor: "Impact",
      definition: "Effect on core outcome (ITC recovered or reconciliation time cut per batch).",
      scale: "0.25 Minimal · 0.5 Low · 1 Medium · 2 High · 3 Massive",
      rationale: "Standard Intercom RICE scale prevents score inflation — '3' is reserved for step-change recovery or speed gains.",
    },
    {
      factor: "Confidence",
      definition: "How well-supported the impact and effort estimates are by evidence.",
      scale: "50% Low · 80% Medium · 100% High",
      rationale: "Features tied directly to observed file-parsing/matching pain score 80–100%; speculative growth bets stay at 50%.",
    },
    {
      factor: "Effort",
      definition: "Total product, engineering, QA, and security-review time required.",
      scale: "Person-months (0.25 – 6.0)",
      rationale: "Explicitly penalizes licensing, compliance review, and fragile third-party API maintenance.",
    },
  ],
  riceItems: [
    {
      id: "RICE-01",
      initiative: "Fuzzy Invoice Normalization + Review Queue",
      theme: "Matching Accuracy",
      reach: 90,
      impact: 3,
      confidence: 80,
      effort: 0.75,
      tier: "Ship Now",
      evidenceStatus: "Observed feedback",
      rationale: "Directly eliminates false-positive mismatches caused by slashes, zeros, and FY suffixes across almost every upload.",
    },
    {
      id: "RICE-02",
      initiative: "Supplier-Grouped WhatsApp Nudge Drafts",
      theme: "Action Workflow",
      reach: 80,
      impact: 2,
      confidence: 100,
      effort: 0.5,
      tier: "Ship Now",
      evidenceStatus: "Observed feedback",
      rationale: "Tiny effort with zero API approval risk; collapses multiple texts per vendor into one clear rupee-exposure message.",
    },
    {
      id: "RICE-03",
      initiative: "Audit Rule Column in .xlsx/.csv Export",
      theme: "Trust & Retention",
      reach: 75,
      impact: 1,
      confidence: 100,
      effort: 0.25,
      tier: "Ship Now",
      evidenceStatus: "Observed feedback",
      rationale: "Essential trust requirement once fuzzy matching is introduced; CAs need deterministic proof of every match decision.",
    },
    {
      id: "RICE-04",
      initiative: "Multi-Month GSTR-2B Carry-Forward Ledger",
      theme: "Trust & Retention",
      reach: 70,
      impact: 2,
      confidence: 80,
      effort: 1.0,
      tier: "Next Cycle",
      evidenceStatus: "Hypothesis",
      rationale: "Turns a monthly utility into a sticky retention habit by proving recovered rupee ITC over consecutive cycles.",
    },
    {
      id: "RICE-05",
      initiative: "Credit/Debit Note (CDNR) & RCM Isolation",
      theme: "Matching Accuracy",
      reach: 45,
      impact: 2,
      confidence: 80,
      effort: 0.75,
      tier: "Next Cycle",
      evidenceStatus: "Observed feedback",
      rationale: "Prevents distorted net-variance math for mature SMEs with frequent returns or reverse-charge transactions.",
    },
    {
      id: "RICE-06",
      initiative: "Direct Tally Desktop Auto-Connector",
      theme: "ERP & Data Sync",
      reach: 50,
      impact: 2,
      confidence: 50,
      effort: 3.0,
      tier: "Defer",
      evidenceStatus: "Hypothesis",
      rationale: "High installation friction, Windows desktop support surface, and fragile local version drift before repeat demand is proven.",
    },
    {
      id: "RICE-07",
      initiative: "GSP / GSTN OTP Auto-Sync Integration",
      theme: "ERP & Data Sync",
      reach: 85,
      impact: 3,
      confidence: 50,
      effort: 4.5,
      tier: "Defer",
      evidenceStatus: "Hypothesis",
      rationale: "Strong eventual moat, but licensing fees and security compliance overhead kill bootstrapped velocity during pilot validation.",
    },
    {
      id: "RICE-08",
      initiative: "Automated WhatsApp Business API Campaigns",
      theme: "Action Workflow",
      reach: 60,
      impact: 1,
      confidence: 50,
      effort: 2.0,
      tier: "Defer",
      evidenceStatus: "Hypothesis",
      rationale: "Adds Meta template approvals, opt-in compliance, and brand risk if triggered on an unreviewed false mismatch.",
    },
  ],
  sequencingTakeaways: [
    "Top 3 items ('Ship Now') share a common pattern: low effort (0.25–0.75 PM), high confidence (80–100%), and zero third-party licensing or API-approval risk.",
    "Heavy platform bets (GSP auto-sync and Tally connector) rank lower purely because low confidence (50%) and high effort (3.0–4.5 PM) expose the roadmap to premature complexity.",
    "Note on honesty: reach scores use a normalized 100-workspace planning baseline so hiring managers can audit the trade-off math without disguising assumptions as historical customer metrics.",
  ],
};

export function computeRiceScore(item: Pick<RiceItem, "reach" | "impact" | "confidence" | "effort">): number {
  return Math.round(((item.reach * item.impact * (item.confidence / 100)) / item.effort) * 10) / 10;
}

const prdMarkdown = `# Compliance Shield v2 — Product Requirements Document (PRD)

- **Owner:** ${complianceShieldPrd.meta.owner}
- **Version:** ${complianceShieldPrd.meta.version}
- **Status:** ${complianceShieldPrd.meta.status}
- **Target Window:** ${complianceShieldPrd.meta.targetWindow}
- **Last Updated:** ${complianceShieldPrd.meta.lastUpdated}

## 01. Executive Summary
${complianceShieldPrd.executiveSummary.map((p) => p).join("\n\n")}

## 02. Problem Statement
${complianceShieldPrd.problemStatement.summary}

- **Target Persona:** ${complianceShieldPrd.problemStatement.persona}
- **Workflow Pain:** ${complianceShieldPrd.problemStatement.workflowPain}
- **Cost of Inaction:** ${complianceShieldPrd.problemStatement.costOfInaction}

## 03. Goals & Non-Goals
### Goals
${complianceShieldPrd.goals.map((g) => `- ${g}`).join("\n")}

### Non-Goals
${complianceShieldPrd.nonGoals.map((ng) => `- ${ng}`).join("\n")}

## 04. User Stories & Acceptance Criteria
${complianceShieldPrd.userStories
  .map(
    (s) =>
      `### ${s.id} (${s.priority}) — ${s.persona}\n> ${s.story}\n\n${s.acceptanceCriteria
        .map((ac) => `- [ ] ${ac}`)
        .join("\n")}`
  )
  .join("\n\n")}

## 05. Functional Scope
${complianceShieldPrd.functionalScope
  .map((f) => `### ${f.title} (${f.tag})\n${f.details}`)
  .join("\n\n")}

## 06. Edge Cases & Failure Modes
| Scenario | Risk | System Behavior | Fallback |
| --- | --- | --- | --- |
${complianceShieldPrd.edgeCases
  .map((e) => `| ${e.scenario} | ${e.risk} | ${e.systemBehavior} | ${e.fallback} |`)
  .join("\n")}

## 07. Success Metrics & Guardrails
| Category | Metric | Target | Measurement |
| --- | --- | --- | --- |
${complianceShieldPrd.successMetrics
  .map((m) => `| ${m.category} | ${m.metric} | ${m.target} | ${m.measurement} |`)
  .join("\n")}

## 08. Phased Rollout Plan
${complianceShieldPrd.rolloutPlan
  .map(
    (p) =>
      `### ${p.phase} (${p.window})\n- **Audience:** ${p.audience}\n${p.goals
        .map((g) => `- ${g}`)
        .join("\n")}\n- **Exit Criteria:** ${p.exitCriteria}`
  )
  .join("\n\n")}

## 09. Open Questions
${complianceShieldPrd.openQuestions
  .map((q) => `- **${q.question}** — Owner: ${q.owner} (Decision by: ${q.decisionNeededBy})`)
  .join("\n")}
`;

const riceMarkdown = `# Compliance Shield Product Teardown & RICE Prioritization Matrix

- **Owner:** ${riceTeardown.meta.owner}
- **Version:** ${riceTeardown.meta.version}
- **Status:** ${riceTeardown.meta.status}
- **Planning Window:** ${riceTeardown.meta.targetWindow}
- **Formula:** \`${riceTeardown.scoringFormula}\`

> ${riceTeardown.scoringNote}

## 01. Teardown Context
${riceTeardown.teardownContext.join("\n\n")}

## 02. Strengths & Friction Found
${riceTeardown.strengthsAndGaps
  .map((s) => `- **${s.kind} — ${s.area}:** ${s.finding}`)
  .join("\n")}

## 03. Workflow Comparison
| Dimension | Manual Excel | Legacy ERP Plugin | Enterprise GSP | Compliance Shield |
| --- | --- | --- | --- | --- |
${riceTeardown.competitiveMatrix
  .map(
    (r) =>
      `| ${r.dimension} | ${r.manualExcel} | ${r.legacyErpPlugin} | ${r.enterpriseGsp} | ${r.complianceShield} |`
  )
  .join("\n")}

## 04. RICE Scoring Rubric
| Factor | Definition | Scale | Rationale |
| --- | --- | --- | --- |
${riceTeardown.criteria
  .map((c) => `| ${c.factor} | ${c.definition} | ${c.scale} | ${c.rationale} |`)
  .join("\n")}

## 05. Prioritized Backlog Matrix
| Rank | Initiative | Reach | Impact | Confidence | Effort (PM) | RICE | Tier |
| --- | --- | --- | --- | --- | --- | --- | --- |
${[...riceTeardown.riceItems]
  .sort((a, b) => computeRiceScore(b) - computeRiceScore(a))
  .map(
    (item, idx) =>
      `| #${idx + 1} | ${item.initiative} | ${item.reach} | ${item.impact} | ${item.confidence}% | ${item.effort} | **${computeRiceScore(item)}** | ${item.tier} |`
  )
  .join("\n")}

## 06. Sequencing Takeaways
${riceTeardown.sequencingTakeaways.map((t) => `- ${t}`).join("\n")}
`;

export const artifacts: ArtifactEntry[] = [
  {
    slug: "compliance-shield-v2-prd",
    index: "01",
    type: "PRD",
    title: "Compliance Shield v2 — Product Requirements Document",
    subtitle: "Fuzzy invoice normalization, multi-month ITC carry-forward, and audit-safe pilot rollout.",
    summary:
      "Full PRD covering problem statement, goals vs. non-goals, P0–P2 user stories with acceptance criteria, edge-case table, pilot target metrics, phased rollout plan, and open questions.",
    readingTime: "7 min read",
    status: "Ready for Pilot Review",
    version: "v2.0 Draft",
    tags: ["B2B FinTech", "PRD", "GST / ITC", "Rollout Plan"],
    relatedCaseStudyPath: "/projects/compliance-shield",
    relatedCaseStudyLabel: "Compliance Shield Case Study",
    toc: [
      { id: "executive-summary", label: "Executive Summary", shortIndex: "01" },
      { id: "problem-statement", label: "Problem Statement", shortIndex: "02" },
      { id: "goals-non-goals", label: "Goals & Non-Goals", shortIndex: "03" },
      { id: "user-stories", label: "User Stories & AC", shortIndex: "04" },
      { id: "functional-scope", label: "Functional Scope", shortIndex: "05" },
      { id: "edge-cases", label: "Edge Cases", shortIndex: "06" },
      { id: "success-metrics", label: "Success Metrics", shortIndex: "07" },
      { id: "rollout-plan", label: "Rollout Plan", shortIndex: "08" },
      { id: "open-questions", label: "Open Questions", shortIndex: "09" },
    ],
    markdownSource: prdMarkdown,
  },
  {
    slug: "rice-prioritization-teardown",
    index: "02",
    type: "Teardown & RICE Matrix",
    title: "Product Teardown & RICE Prioritization Matrix",
    subtitle: "Evaluating GST reconciliation alternatives and transparently scoring the v2 backlog.",
    summary:
      "Workflow teardown comparing Manual Excel, ERP plugins, Enterprise GSP suites, and Compliance Shield — paired with an interactive, sortable RICE matrix and explicit scoring rubric.",
    readingTime: "6 min read",
    status: "Active Planning Matrix",
    version: "v1.0",
    tags: ["Prioritization", "RICE Matrix", "Product Teardown", "Roadmap"],
    relatedCaseStudyPath: "/projects/compliance-shield",
    relatedCaseStudyLabel: "Compliance Shield Case Study",
    toc: [
      { id: "teardown-context", label: "Teardown Context", shortIndex: "01" },
      { id: "strengths-gaps", label: "Strengths & Friction", shortIndex: "02" },
      { id: "competitive-matrix", label: "Workflow Comparison", shortIndex: "03" },
      { id: "scoring-rubric", label: "RICE Scoring Rubric", shortIndex: "04" },
      { id: "rice-matrix", label: "Prioritized Matrix", shortIndex: "05" },
      { id: "sequencing-takeaways", label: "Sequencing Takeaways", shortIndex: "06" },
    ],
    markdownSource: riceMarkdown,
  },
];

export function getArtifactBySlug(slug: string): ArtifactEntry | undefined {
  return artifacts.find((a) => a.slug === slug);
}
