export type GstMatchStatus =
  | "MATCHED"
  | "TAX_RATE_MISMATCH"
  | "AMOUNT_MISMATCH"
  | "MISSING_IN_GSTR2B"
  | "MISSING_IN_BOOKS";

export interface GstReconciliationRow {
  id: string;
  invoiceNo: string;
  invoiceDate: string;
  vendorName: string;
  vendorGstin: string;
  vendorPhone: string;
  taxableValue: number;
  booksTax: number;
  portalTax: number;
  taxSlabBooks: string;
  taxSlabPortal: string;
  status: GstMatchStatus;
  section16Flag: string;
  recommendedAction: string;
  bucket: "ELIGIBLE" | "AT_RISK" | "UNBOOKED";
}

export const COMPLIANCE_SHIELD_URL = "https://complianceshield.cloud.run";

export const SAMPLE_PERIOD = "FY 2025–26 · Oct 2025";

export const SAMPLE_GST_ROWS: GstReconciliationRow[] = [
  {
    id: "inv-01",
    invoiceNo: "SI/25-26/1042",
    invoiceDate: "04 Oct 2025",
    vendorName: "Bharat Industrial Components Pvt. Ltd.",
    vendorGstin: "27AABCB4821M1Z5",
    vendorPhone: "+91 98201 44120",
    taxableValue: 185000,
    booksTax: 33300,
    portalTax: 33300,
    taxSlabBooks: "18% IGST",
    taxSlabPortal: "18% IGST",
    status: "MATCHED",
    section16Flag: "Compliant · Verified in GSTR-2B",
    recommendedAction: "Claim in GSTR-3B",
    bucket: "ELIGIBLE",
  },
  {
    id: "inv-02",
    invoiceNo: "KVS/25/889",
    invoiceDate: "09 Oct 2025",
    vendorName: "Kaveri Precision Tools LLP",
    vendorGstin: "29AADCK9104E1Z2",
    vendorPhone: "+91 98450 77318",
    taxableValue: 142000,
    booksTax: 25560,
    portalTax: 0,
    taxSlabBooks: "18% IGST",
    taxSlabPortal: "Not Filed",
    status: "MISSING_IN_GSTR2B",
    section16Flag: "Sec 16(2)(aa) Hold · Not reflected in 2B",
    recommendedAction: "Nudge vendor",
    bucket: "AT_RISK",
  },
  {
    id: "inv-03",
    invoiceNo: "NRG/OCT/217",
    invoiceDate: "12 Oct 2025",
    vendorName: "Narmada Packaging Solutions",
    vendorGstin: "07AAACN3312K1Z9",
    vendorPhone: "+91 98112 65094",
    taxableValue: 96000,
    booksTax: 17280,
    portalTax: 11520,
    taxSlabBooks: "18% CGST/SGST",
    taxSlabPortal: "12% CGST/SGST",
    status: "TAX_RATE_MISMATCH",
    section16Flag: "Sec 16(2)(aa) Review · Rate gap ₹5,760",
    recommendedAction: "Verify tax slab",
    bucket: "AT_RISK",
  },
  {
    id: "inv-04",
    invoiceNo: "VDL/25-26/491",
    invoiceDate: "16 Oct 2025",
    vendorName: "Vardhman Freight & Logistics",
    vendorGstin: "24AAECV7240P1Z1",
    vendorPhone: "+91 98250 19843",
    taxableValue: 112500,
    booksTax: 13500,
    portalTax: 11880,
    taxSlabBooks: "12% IGST",
    taxSlabPortal: "12% IGST (₹99k)",
    status: "AMOUNT_MISMATCH",
    section16Flag: "Sec 16(2)(aa) Review · Value diff ₹1,620",
    recommendedAction: "Reconcile invoice",
    bucket: "AT_RISK",
  },
  {
    id: "inv-05",
    invoiceNo: "SCL/25/310",
    invoiceDate: "19 Oct 2025",
    vendorName: "Shree Cloud Hosting Services",
    vendorGstin: "36AABCS6019H1Z4",
    vendorPhone: "+91 97010 52480",
    taxableValue: 64000,
    booksTax: 0,
    portalTax: 11520,
    taxSlabBooks: "Missing",
    taxSlabPortal: "18% IGST",
    status: "MISSING_IN_BOOKS",
    section16Flag: "Unbooked Credit · Capture before Sec 16(4)",
    recommendedAction: "Record entry",
    bucket: "UNBOOKED",
  },
  {
    id: "inv-06",
    invoiceNo: "MTP/25-26/774",
    invoiceDate: "24 Oct 2025",
    vendorName: "Meridian Tech Peripherals",
    vendorGstin: "09AAACM5583Q1Z7",
    vendorPhone: "+91 98390 31105",
    taxableValue: 215000,
    booksTax: 38700,
    portalTax: 38700,
    taxSlabBooks: "18% CGST/SGST",
    taxSlabPortal: "18% CGST/SGST",
    status: "MATCHED",
    section16Flag: "Compliant · Verified in GSTR-2B",
    recommendedAction: "Claim in GSTR-3B",
    bucket: "ELIGIBLE",
  },
];

export const STATUS_META: Record<
  GstMatchStatus,
  {
    label: string;
    shortTag: string;
    badgeClass: string;
    textClass: string;
    description: string;
  }
> = {
  MATCHED: {
    label: "MATCHED",
    shortTag: "Verified",
    badgeClass: "border-emerald-400/35 bg-emerald-400/10 text-emerald-300",
    textClass: "text-emerald-300",
    description: "Books and GSTR-2B invoice aligned",
  },
  TAX_RATE_MISMATCH: {
    label: "TAX_RATE_MISMATCH",
    shortTag: "Rate Gap",
    badgeClass: "border-[#e5a93b]/40 bg-[#e5a93b]/10 text-[#e5a93b]",
    textClass: "text-[#e5a93b]",
    description: "IGST / CGST / SGST rate differs",
  },
  AMOUNT_MISMATCH: {
    label: "AMOUNT_MISMATCH",
    shortTag: "Value Diff",
    badgeClass: "border-[#fb923c]/40 bg-[#fb923c]/10 text-[#fdba74]",
    textClass: "text-[#fdba74]",
    description: "Taxable value or tax amount differs",
  },
  MISSING_IN_GSTR2B: {
    label: "MISSING_IN_GSTR2B",
    shortTag: "Not Filed",
    badgeClass: "border-rose-400/40 bg-rose-400/10 text-rose-300",
    textClass: "text-rose-300",
    description: "Booked invoice not filed by supplier",
  },
  MISSING_IN_BOOKS: {
    label: "MISSING_IN_BOOKS",
    shortTag: "Unbooked",
    badgeClass: "border-[#38bdf8]/40 bg-[#38bdf8]/10 text-[#38bdf8]",
    textClass: "text-[#38bdf8]",
    description: "Portal credit missing in purchase ledger",
  },
};

export function formatINR(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  const formatted = new Intl.NumberFormat("en-IN").format(abs);
  return amount < 0 ? `-₹${formatted}` : `₹${formatted}`;
}

export function computeGstSummary(rows: GstReconciliationRow[]) {
  const totalBooksTax = rows.reduce((sum, r) => sum + r.booksTax, 0);
  const totalPortalTax = rows.reduce((sum, r) => sum + r.portalTax, 0);

  const eligibleItc = rows
    .filter((r) => r.status === "MATCHED")
    .reduce((sum, r) => sum + r.portalTax, 0);

  const itcAtRisk = rows
    .filter(
      (r) =>
        r.status === "MISSING_IN_GSTR2B" ||
        r.status === "TAX_RATE_MISMATCH" ||
        r.status === "AMOUNT_MISMATCH"
    )
    .reduce((sum, r) => sum + Math.max(0, r.booksTax - r.portalTax), 0);

  const unbookedPortalItc = rows
    .filter((r) => r.status === "MISSING_IN_BOOKS")
    .reduce((sum, r) => sum + r.portalTax, 0);

  const netVariance = totalBooksTax - totalPortalTax;
  const flaggedCount = rows.filter((r) => r.status !== "MATCHED").length;

  return {
    totalBooksTax,
    totalPortalTax,
    eligibleItc,
    itcAtRisk,
    unbookedPortalItc,
    netVariance,
    flaggedCount,
  };
}

export function buildWhatsAppNudge(row: GstReconciliationRow): string {
  const diff = Math.abs(row.booksTax - row.portalTax);
  const issueLine =
    row.status === "MISSING_IN_GSTR2B"
      ? `is missing in our GSTR-2B (${SAMPLE_PERIOD}). Under Section 16(2)(aa), ITC of ${formatINR(
          row.booksTax
        )} is currently on hold.`
      : row.status === "TAX_RATE_MISMATCH"
      ? `shows a GST rate mismatch (Books: ${row.taxSlabBooks} / ${formatINR(
          row.booksTax
        )} vs GSTR-2B: ${row.taxSlabPortal} / ${formatINR(
          row.portalTax
        )}). Net ITC variance: ${formatINR(diff)}.`
      : row.status === "AMOUNT_MISMATCH"
      ? `shows a taxable value / tax difference (Books: ${formatINR(
          row.booksTax
        )} vs GSTR-2B: ${formatINR(
          row.portalTax
        )}). Variance: ${formatINR(diff)}.`
      : row.status === "MISSING_IN_BOOKS"
      ? `appears in GSTR-2B (${formatINR(
          row.portalTax
        )}) and is pending entry in our purchase register.`
      : `is verified and aligned between our Purchase Register and GSTR-2B.`;

  return `Hi ${row.vendorName} team,\n\nQuick GST reconciliation check for ${SAMPLE_PERIOD}:\n• Invoice: ${row.invoiceNo} (${row.invoiceDate})\n• GSTIN: ${row.vendorGstin}\n• Status: ${row.status}\n\nThis invoice ${issueLine}\n\nCould you please review and confirm before our GSTR-3B filing window?\n\n— Shared via Compliance Shield`;
}
